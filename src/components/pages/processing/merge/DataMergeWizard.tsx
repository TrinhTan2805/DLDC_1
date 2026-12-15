import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import {
  Check, FileText, Database, Table2, KeyRound, ClipboardCheck, Sparkles, AlertTriangle, Rows3, Plus, Trash2, Eraser,
  ChevronUp, GitMerge, ArrowUp, X, SquarePen,
} from 'lucide-react';
import { BaseModal } from '../../../common/BaseModal';
import { Tooltip, TooltipTrigger, TooltipContent } from '../../../ui/tooltip';
import { ConfirmModal } from '../../../common/ConfirmModal';
import {
  Badge, TruncatedText, BTN_OUTLINE, BTN_OUTLINE_BLUE, BTN_CANCEL, BTN_PRIMARY, BTN_FOCUS, RowIconAction, INPUT_CLS, VIEW_FIELD_CLS, LABEL_CLS, REQUIRED_MARK, FIELD_LABEL, FIELD_VALUE,
  SECTION_TITLE, TABLE_HEAD_BG, TABLE_HEAD_ROW_CLS, TABLE_WRAP_CLS, TOOLTIP_CLS, SearchableSelect, normalizeSearch,
} from '../../collection/collectionUi';
import { initialTargetDatabases } from '../mockTargetDatabases';
import {
  MergeConfig, MergeTargetColumn, MergeSourceRef, JoinStep, JoinType, CombineType, OnCondition, WhereCondition, UnionColumn, ColumnMapping, ValueMode,
  JoinOperator, FilterOperator, DuplicateRule, ResultColumn, OrderByItem, SortDir,
  mergeSourceDatasets, mergeTargetTables, findDataset, getSourceGroup, typeFamily, countRules, ruleIncomplete, hasUnsavedRules, sourceKeyOf,
  tableColumns, columnsBeforeJoin, resultColumns, allJoinColumns, columnLabel, splitRef, usedSources, describeMapping,
  mappingFilled, isOptionalColumn, isSourceKeyColumn, hasUnionOrFull, operandLabel,
  RULE_GROUP_LABEL, COLLECT_DATA_STATUS_LABEL, COMBINE_TITLE, COMBINE_DESC, JOIN_TYPE_LABEL, JOIN_TYPE_DESC, JOIN_OPERATORS,
  FILTER_OPERATOR_LABEL, VALUE_MODE_LABEL, DUPLICATE_RULE_LABEL, SORT_DIR_LABEL, filterNeedsValue, unionLabel, sqlJoinLines, sqlLines,
} from './mockDataMerge';
import { MergeSourceRules } from './MergeSourceRules';

interface DataMergeWizardProps {
  isOpen: boolean;
  onClose: () => void;
  initial?: MergeConfig | null;
  onSave: (config: MergeConfig, activate: boolean) => void;
}

// Kết hợp đặt trước Bảng đích: cột gợi ý cho bảng tạo mới lấy từ kết quả kết hợp
const STEPS = [
  { s: 1, label: 'Thông tin chung', icon: FileText },
  { s: 2, label: 'Chọn nguồn', icon: Database },
  { s: 3, label: 'Xử lý nguồn', icon: Eraser },
  { s: 4, label: 'Kết hợp', icon: GitMerge },
  { s: 5, label: 'Bảng đích & ánh xạ', icon: Table2 },
  { s: 6, label: 'Xem lại & lưu', icon: ClipboardCheck },
];
const LAST_STEP = STEPS.length;

const TH = 'px-3 py-[13px] leading-4 text-left font-bold text-black whitespace-nowrap text-[13px]';
const TD = 'px-3 py-1 text-left text-black text-[13px]';
const ROW = 'h-12 bg-white border-b border-[#E0E0E0] hover:bg-[#F8FAFC] transition-colors';
const EDIT_ROW = 'bg-white border-b border-[#E0E0E0] last:border-b-0 align-top';
const CHECKBOX = 'w-4 h-4 accent-[#155DFC] cursor-pointer disabled:cursor-not-allowed';
const HINT = 'text-[12px] text-[#64748B]';
const ERROR_TEXT = 'mt-1 text-[12px] text-[#DC2626]';
const WARN_TEXT = 'mt-1 flex items-start gap-1 text-[12px] text-[#D97706]';
const POPOVER_Z = 'z-[1000000]'; // danh sách thả xuống nằm trên modal

// So khớp tên trường để gợi ý ánh xạ / khóa: bỏ dấu, gạch dưới, hoa thường
const simplify = (v: string) => normalizeSearch(v).replace(/[^a-z0-9]/g, '');
const SYNONYMS: Record<string, string[]> = {
  cccd: ['socccd', 'sodinhdanh', 'madinhdanh', 'masodinhdanh'],
  hoten: ['hotenday'],
  diachi: ['diachithuongtru'],
  noikcb: ['noidangkykcb'],
  ngaysinh: [], gioitinh: [], noisinh: [], dantoc: [], ngaydangky: [],
};
const isSimilar = (a: string, b: string) => {
  const x = simplify(a);
  const y = simplify(b);
  if (x === y) return true;
  return Object.entries(SYNONYMS).some(([k, list]) => {
    const all = [k, ...list];
    return all.includes(x) && all.includes(y);
  });
};

let seq = 0;
const newId = () => `j${Date.now().toString(36)}${seq++}`;
const emptyOn = (): OnCondition => ({ left: '', operator: '=', rightKind: 'column', right: '', value: '', normalize: 'trim' });
const emptyValueCondition = (): OnCondition => ({ left: '', operator: '=', rightKind: 'value', right: '', value: '', normalize: 'none' });
const emptyWhere = (): WhereCondition => ({ field: '', operator: '=', value: '' });
const emptyJoin = (table: string): JoinStep => ({ id: newId(), type: 'left', table, conditions: [emptyOn()], oneToMany: 'latest' });
const emptyMapping = (): ColumnMapping => ({ mode: 'column', columns: [], value: '' });
// Mặc định hệ thống: ON so khớp sau khi bỏ khoảng trắng đầu/cuối; 1 dòng khớp nhiều dòng → lấy bản ghi cập nhật mới nhất
const conditionFilled = (x: OnCondition) => !!x.left && (x.rightKind === 'column' ? !!x.right : !!x.value.trim());
const joinComplete = (j: JoinStep) => !!j.table && j.conditions.length > 0 && j.conditions.every(conditionFilled);

const emptyConfig = (): MergeConfig => ({
  id: '', code: '', name: '', description: '', status: 'draft', targetDbId: '', targetTable: '',
  dataStatus: 'EMPTY',
  sources: [], combineType: 'join', baseTable: '', joins: [], unionAll: true, unionColumns: [], filters: [], sourceFilters: {}, orderBy: [], selectColumns: [],
  mappings: {}, targetKey: { mode: 'auto', column: '' },
  duplicateRule: 'keep_old', duplicateTimeColumn: '', sourcePriority: [], dataCount: 0,
  schedule: 'Thủ công', createdBy: 'Nguyễn Văn A', createdAt: '',
});

// Union – tự khớp theo tên: lấy các trường của nguồn đầu, mỗi nguồn khác ghép trường cùng tên (mỗi trường dùng 1 lần)
const autoUnionFor = (c: MergeConfig): UnionColumn[] => {
  const [first, ...others] = c.sources.map(s => s.datasetId);
  if (!first) return [];
  const result: UnionColumn[] = [];
  (findDataset(first)?.fields || []).forEach(f => {
    if (result.some(u => isSimilar(u.name, f.name))) return;
    const refs: Record<string, string> = { [first]: f.name };
    others.forEach(id => {
      const hit = findDataset(id)?.fields.find(x => isSimilar(x.name, f.name) && !result.some(u => u.refs[id] === x.name));
      refs[id] = hit?.name || '';
    });
    result.push({ name: f.name, refs });
  });
  return result;
};

// Dựng sẵn phần kết hợp theo các nguồn đã chọn: Join = nguồn đầu làm bảng chính, mỗi nguồn còn lại 1 dòng nối
const ensureCombine = (c: MergeConfig): MergeConfig => {
  if (c.sources.length < 2) return c;
  const ids = c.sources.map(x => x.datasetId);
  if (c.combineType === 'union') return c.unionColumns.length ? c : { ...c, unionColumns: autoUnionFor(c) };
  const base = ids.includes(c.baseTable) ? c.baseTable : ids[0];
  const joins = c.joins.filter(j => ids.includes(j.table) && j.table !== base);
  ids.filter(id => id !== base && !joins.some(j => j.table === id)).forEach(id => joins.push(emptyJoin(id)));
  return { ...c, baseTable: base, joins };
};

// Bỏ mọi tham chiếu tới 1 bảng (khi bỏ chọn nguồn / đổi bảng nối)
const refersTo = (ref: string, table: string) => splitRef(ref).operand === table;
const dropConditionsOf = (j: JoinStep, table: string): JoinStep =>
  ({ ...j, conditions: j.conditions.filter(x => !refersTo(x.left, table) && !(x.rightKind === 'column' && refersTo(x.right, table))) });

// Bảng mới tạo theo kết quả kết hợp (câu SELECT ở bước ④): mỗi cột kết quả = 1 cột đích, Cách lấy = Theo cột.
// Chưa có khóa chính – người dùng tự chọn; tên cột trùng thì thêm hậu tố _2, _3…
const suggestTable = (c: MergeConfig) => {
  const cols: MergeTargetColumn[] = [];
  const mappings: Record<string, ColumnMapping> = {};
  resultColumns(c).forEach(x => {
    const base = splitRef(x.ref).field;
    let name = base;
    for (let n = 2; cols.some(k => k.name.toUpperCase() === name.toUpperCase()); n++) name = `${base}_${n}`;
    cols.push({ name, type: x.type, nullable: true });
    mappings[name] = { mode: 'column', columns: [x.ref], value: '' };
  });
  return { newTableColumns: cols, mappings, targetKey: { mode: 'auto' as const, column: '' } };
};

const KV = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="space-y-1">
    <div className={FIELD_LABEL}>{label}</div>
    <div className={FIELD_VALUE}>{children}</div>
  </div>
);

// Chọn nhiều cột có thứ tự: lấy cột đầu tiên có dữ liệu
function PriorityPicker({ value, options, onChange, label }: { value: string[]; options: ResultColumn[]; onChange: (v: string[]) => void; label: string }) {
  const labelOf = (ref: string) => options.find(o => o.ref === ref)?.label || ref;
  return (
    <div className="space-y-1.5">
      {value.map((ref, i) => (
        <div key={ref} className="flex items-center gap-1.5 h-9 pl-2 pr-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
          <span className="w-5 h-5 shrink-0 rounded-full bg-[#EAF3FF] text-blue-600 text-[11px] font-semibold flex items-center justify-center">{i + 1}</span>
          <span className="flex-1 min-w-0 text-[#020817]"><TruncatedText text={labelOf(ref)} /></span>
          <RowIconAction label="Lên trên" onClick={() => { const a = [...value]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; onChange(a); }} disabledReason={i === 0 ? 'Đang ở đầu' : undefined}>
            <ArrowUp className="w-4 h-4" />
          </RowIconAction>
          <RowIconAction label="Bỏ cột" onClick={() => onChange(value.filter(x => x !== ref))}><X className="w-4 h-4" /></RowIconAction>
        </div>
      ))}
      <SearchableSelect
        value=""
        onChange={v => v && onChange([...value, v])}
        options={options.filter(o => !value.includes(o.ref)).map(o => ({ value: o.ref, label: o.label }))}
        ariaLabel={label}
        placeholder={value.length ? '+ Thêm cột ưu tiên tiếp theo' : '-- Chọn các cột theo thứ tự ưu tiên --'}
        searchPlaceholder="Tìm theo Bảng.Cột"
        contentClassName={POPOVER_Z}
      />
    </div>
  );
}

export function DataMergeWizard({ isOpen, onClose, initial, onSave }: DataMergeWizardProps) {
  const [step, setStep] = useState(1);
  const [cfg, setCfg] = useState<MergeConfig>(emptyConfig());
  const [errors, setErrors] = useState<Record<string, string>>({});
  // Bước 2: popup Thêm mới bảng nguồn
  const [addOpen, setAddOpen] = useState(false);
  const [addGroup, setAddGroup] = useState('Trong ngành');
  const [addKeyword, setAddKeyword] = useState('');
  const [addDb, setAddDb] = useState('');
  const [addChecked, setAddChecked] = useState<string[]>([]);
  // Bước 3
  const [ruleSource, setRuleSource] = useState('');
  // Bước 4: dòng bảng nối đang mở phần điều kiện (mặc định mở khi chưa nhập đủ)
  const [openJoins, setOpenJoins] = useState<Record<string, boolean>>({});
  const [selectKeyword, setSelectKeyword] = useState('');
  // Bước 5
  const [tableMode, setTableMode] = useState<'existing' | 'new'>('existing');
  const [newTableName, setNewTableName] = useState('');
  // Xác nhận thao tác làm mất dữ liệu đã nhập
  const [pending, setPending] = useState<{ title: string; message: string; confirmText: string; onConfirm: () => void } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const base = initial ? { ...emptyConfig(), ...JSON.parse(JSON.stringify(initial)) } as MergeConfig : emptyConfig();
    const isNew = !!initial && !mergeTargetTables.some(t => t.dbId === initial.targetDbId && t.name === initial.targetTable);
    setCfg(base);
    setStep(1);
    setErrors({});
    setAddOpen(false);
    setAddGroup('');
    setAddDb('');
    setAddChecked([]);
    setRuleSource(base.sources[0]?.datasetId || '');
    setOpenJoins({});
    setSelectKeyword('');
    setTableMode(isNew ? 'new' : 'existing');
    setNewTableName(isNew ? initial!.targetTable : '');
    setPending(null);
  }, [isOpen, initial]);

  // Đã có dữ liệu: chỉ sửa Thông tin chung (trừ mã) và Xử lý nguồn; Chọn nguồn / Kết hợp / Bảng đích & ánh xạ chỉ xem
  const locked = !!initial && initial.dataCount > 0;
  const LOCKED_STEPS = [2, 4, 5];
  const update = (patch: Partial<MergeConfig>) => setCfg(prev => ({ ...prev, ...patch }));
  // Bảng nối mới / chưa đủ điều kiện thì mở sẵn phần sửa; đã mở thì giữ mở cho tới khi người dùng thu gọn
  useEffect(() => {
    setOpenJoins(prev => {
      const missing = cfg.joins.filter(j => prev[j.id] === undefined);
      return missing.length ? { ...prev, ...Object.fromEntries(missing.map(j => [j.id, !joinComplete(j)])) } : prev;
    });
  }, [cfg.joins]);
  const updateSource = (id: string, patch: Partial<MergeSourceRef>) =>
    setCfg(prev => ({ ...prev, sources: prev.sources.map(s => s.datasetId === id ? { ...s, ...patch } : s) }));
  const selectedIds = cfg.sources.map(s => s.datasetId);
  const resultCols = useMemo(() => resultColumns(cfg), [cfg.combineType, cfg.baseTable, cfg.joins, cfg.unionColumns, cfg.sources]);
  const colOptions = resultCols.map(c => ({ value: c.ref, label: c.label }));

  // Cột đích: bảng có sẵn (tên / kiểu chỉ xem) hoặc bảng tạo mới (sửa được)
  const targetColumns: MergeTargetColumn[] = tableMode === 'existing'
    ? mergeTargetTables.find(t => t.dbId === cfg.targetDbId && t.name === cfg.targetTable)?.columns || []
    : cfg.newTableColumns || [];
  const keyCol = targetColumns.find(c => c.isKey);

  // --- Bước 2: chọn nguồn – danh sách bảng đã chọn + popup Thêm mới ---
  const removeSource = (id: string) => setCfg(prev => {
    const isBase = prev.baseTable === id;
    const mappings = Object.fromEntries(Object.entries(prev.mappings).map(([k, m]) => [k, { ...m, columns: m.columns.filter(r => !refersTo(r, id)) }]));
    return {
      ...prev,
      sources: prev.sources.filter(s => s.datasetId !== id),
      baseTable: isBase ? '' : prev.baseTable,
      joins: isBase ? [] : prev.joins.filter(j => j.table !== id).map(j => dropConditionsOf(j, id)),
      unionColumns: prev.unionColumns.map(u => ({ ...u, refs: Object.fromEntries(Object.entries(u.refs).filter(([k]) => k !== id)) })),
      filters: prev.filters.filter(f => !refersTo(f.field, id)),
      sourceFilters: Object.fromEntries(Object.entries(prev.sourceFilters).filter(([k]) => k !== id)),
      orderBy: prev.orderBy.filter(o => !refersTo(o.field, id)),
      selectColumns: prev.selectColumns.filter(r => !refersTo(r, id)),
      mappings,
      targetKey: refersTo(prev.targetKey.column, id) ? { mode: 'auto', column: '' } : prev.targetKey,
      duplicateTimeColumn: refersTo(prev.duplicateTimeColumn, id) ? '' : prev.duplicateTimeColumn,
      sourcePriority: prev.sourcePriority.filter(x => x !== id),
    };
  });
  // Bảng đã cấu hình ở Xử lý nguồn / Kết hợp / Ánh xạ thì không cho xóa (gỡ cấu hình trước)
  const removeBlockReason = (id: string): string | undefined => {
    const used: string[] = [];
    if ((cfg.sources.find(s => s.datasetId === id)?.rules || []).length) used.push('Xử lý nguồn');
    const inJoin = cfg.combineType === 'join' && cfg.joins.some(j => j.conditions.some(x =>
      conditionFilled(x) && (refersTo(x.left, id) || (x.rightKind === 'column' && refersTo(x.right, id)) || j.table === id)));
    const inUnion = cfg.combineType === 'union' && cfg.unionColumns.some(u => !!u.refs[id]);
    if (inJoin || inUnion || cfg.filters.some(f => refersTo(f.field, id))) used.push('Kết hợp');
    if (Object.values(cfg.mappings).some(m => m.columns.some(r => refersTo(r, id))) || refersTo(cfg.targetKey.column, id)) used.push('Ánh xạ');
    return used.length ? `Đã cấu hình ở bước ${used.join(', ')} – gỡ cấu hình trước khi xóa` : undefined;
  };
  // Popup: Loại nguồn lọc CSDL nguồn; chọn CSDL nguồn thì hiện danh sách bảng
  const addDbOptions = Array.from(new Set(mergeSourceDatasets.filter(d => d.group === addGroup).map(d => d.sourceDb)));
  // Tìm theo tên bảng hoặc dịch vụ thu thập
  const addTables = addDb ? mergeSourceDatasets.filter(d => d.sourceDb === addDb && d.group === addGroup
    && (!addKeyword.trim() || normalizeSearch(`${d.name} ${d.serviceName}`).includes(normalizeSearch(addKeyword)))) : [];
  const openAdd = () => { setAddGroup('Trong ngành'); setAddDb(''); setAddKeyword(''); setAddChecked([]); setAddOpen(true); };
  const addSelected = () => {
    const ids = addChecked.filter(id => !selectedIds.includes(id));
    if (!ids.length) return;
    update({ sources: [...cfg.sources, ...ids.map(datasetId => ({ datasetId }))] });
    setAddChecked([]);
    setErrors(prev => ({ ...prev, sources: '' }));
    toast.success(`Đã thêm ${ids.length} bảng dữ liệu`);
  };

  // --- Bước 4: kết hợp ---
  const ask = (title: string, message: string, confirmText: string, onConfirm: () => void) => setPending({ title, message, confirmText, onConfirm });
  const changeCombineType = (t: CombineType) => {
    if (t === cfg.combineType) return;
    const apply = () => setCfg(prev => ensureCombine({
      ...prev, combineType: t, baseTable: '', joins: [], unionColumns: [], filters: [], sourceFilters: {}, orderBy: [], selectColumns: [],
      mappings: {}, targetKey: { mode: 'auto', column: '' }, duplicateTimeColumn: '',
      ...(tableMode === 'new' ? { newTableColumns: [] } : {}),
    }));
    const hasWork = cfg.joins.some(j => j.conditions.some(conditionFilled)) || cfg.unionColumns.length > 0 || cfg.filters.length > 0
      || Object.values(cfg.mappings).some(mappingFilled);
    if (hasWork) ask('Đổi loại kết hợp', 'Phần kết hợp, điều kiện lọc và ánh xạ đã nhập sẽ bị xóa. Bạn có muốn tiếp tục?', 'Đổi loại', apply);
    else apply();
  };
  const changeBase = (id: string) => {
    if (id === cfg.baseTable) return;
    const apply = () => setCfg(prev => ensureCombine({ ...prev, baseTable: id, joins: [], filters: [], orderBy: [], selectColumns: [] }));
    if (cfg.joins.some(j => j.conditions.some(conditionFilled))) ask('Đổi bảng chính', 'Điều kiện ghép đã nhập sẽ bị xóa. Bạn có muốn tiếp tục?', 'Đổi bảng', apply);
    else apply();
  };
  const setJoin = (i: number, patch: Partial<JoinStep>) =>
    setCfg(prev => ({ ...prev, joins: prev.joins.map((j, k) => (k === i ? { ...j, ...patch } : j)) }));
  const changeJoinTable = (i: number, table: string) => setCfg(prev => {
    const old = prev.joins[i].table;
    return { ...prev, selectColumns: prev.selectColumns.filter(r => !refersTo(r, old)), filters: prev.filters.filter(f => !refersTo(f.field, old)), orderBy: prev.orderBy.filter(o => !refersTo(o.field, old)), joins: prev.joins.map((j, k) => (k === i ? { ...j, table, conditions: [emptyOn(), ...j.conditions.slice(1).filter(x => !refersTo(x.left, old))] } : k > i ? dropConditionsOf(j, old) : j)) };
  });
  const removeJoin = (i: number) => setCfg(prev => {
    const old = prev.joins[i].table;
    return { ...prev, selectColumns: prev.selectColumns.filter(r => !refersTo(r, old)), filters: prev.filters.filter(f => !refersTo(f.field, old)), orderBy: prev.orderBy.filter(o => !refersTo(o.field, old)), joins: prev.joins.filter((_, k) => k !== i).map((j, k) => (k >= i ? dropConditionsOf(j, old) : j)) };
  });
  // Cột lấy ra (SELECT)
  const allCols = cfg.combineType === 'join' ? allJoinColumns(cfg) : [];
  const visibleCols = allCols.filter(o => !selectKeyword.trim() || normalizeSearch(o.label).includes(normalizeSearch(selectKeyword)));
  const usedInMapping = (ref: string) => Object.values(cfg.mappings).some(m => m.columns.includes(ref))
    || cfg.targetKey.column === ref || cfg.duplicateTimeColumn === ref;
  const toggleSelect = (ref: string) => update({
    selectColumns: cfg.selectColumns.includes(ref) ? cfg.selectColumns.filter(r => r !== ref) : allCols.map(o => o.ref).filter(r => r === ref || cfg.selectColumns.includes(r)),
  });
  const toggleAllSelect = (on: boolean) => {
    const vis = visibleCols.map(o => o.ref);
    const keep = on ? [...cfg.selectColumns, ...vis] : cfg.selectColumns.filter(r => !vis.includes(r) || usedInMapping(r));
    update({ selectColumns: allCols.map(o => o.ref).filter(r => keep.includes(r)) });
  };
  const unusedSources = selectedIds.filter(id => id !== cfg.baseTable && !cfg.joins.some(j => j.table === id));
  const addJoin = () => unusedSources[0] && setCfg(prev => ({ ...prev, joins: [...prev.joins, emptyJoin(unusedSources[0])] }));
  const setOn = (i: number, k: number, patch: Partial<OnCondition>) =>
    setJoin(i, { conditions: cfg.joins[i].conditions.map((c, n) => (n === k ? { ...c, ...patch } : c)) });
  const suggestConditions = () => {
    let filled = 0;
    const joins = cfg.joins.map((j, i) => {
      if (!j.table || j.conditions.some(c => c.rightKind === 'column' && c.left && c.right)) return j;
      const lf = columnsBeforeJoin(cfg, i).find(c => isSimilar(splitRef(c.ref).field, 'CCCD'));
      const rf = tableColumns(j.table).find(c => isSimilar(splitRef(c.ref).field, 'CCCD'));
      if (!lf || !rf) return j;
      filled++;
      return { ...j, conditions: [{ ...emptyOn(), left: lf.ref, right: rf.ref }, ...j.conditions.filter(c => c.left || c.right || c.value)] };
    });
    update({ joins });
    if (filled) toast.info(`Đã gợi ý điều kiện ghép cho ${filled} bảng nối theo trường định danh. Vui lòng kiểm tra lại.`);
    else toast.warning('Không tìm thấy cặp trường định danh phù hợp, vui lòng tự thiết lập điều kiện.');
  };
  const setUnionCol = (j: number, patch: Partial<UnionColumn>) =>
    update({ unionColumns: cfg.unionColumns.map((u, k) => (k === j ? { ...u, ...patch } : u)) });
  const orderOptions = cfg.combineType === 'join' ? allCols : resultCols;
  const setOrder = (k: number, patch: Partial<OrderByItem>) => update({ orderBy: cfg.orderBy.map((o, n) => (n === k ? { ...o, ...patch } : o)) });

  const renderWhere = (list: WhereCondition[], options: ResultColumn[], onChange: (next: WhereCondition[]) => void, name: string) => {
    const set = (k: number, patch: Partial<WhereCondition>) => onChange(list.map((f, n) => (n === k ? { ...f, ...patch } : f)));
    return (
      <>
        {list.length > 0 && (
          <div className={`${TABLE_WRAP_CLS} mb-3`}>
            <table className="w-full border-collapse collection-table text-[13px]">
              <thead className={TABLE_HEAD_BG}>
                <tr className={TABLE_HEAD_ROW_CLS}>
                  <th className={`${TH} w-14 !text-center`}>STT</th>
                  <th className={TH}>Cột</th>
                  <th className={`${TH} w-[210px]`}>Điều kiện</th>
                  <th className={TH}>Giá trị</th>
                  <th className={`${TH} w-[80px] !text-center`}>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {list.map((f, k) => (
                  <tr key={k} className={EDIT_ROW}>
                    <td className={`${TD} py-2 leading-10 text-center`}>{k + 1}</td>
                    <td className={`${TD} py-2`}>
                      <select aria-label={`Cột lọc ${k + 1} ${name}`} className={INPUT_CLS} value={f.field} onChange={e => set(k, { field: e.target.value })}>
                        <option value="" disabled hidden>-- Chọn cột --</option>
                        {options.map(o => <option key={o.ref} value={o.ref}>{o.label} ({o.type})</option>)}
                      </select>
                    </td>
                    <td className={`${TD} py-2`}>
                      <select aria-label={`Điều kiện lọc ${k + 1} ${name}`} className={INPUT_CLS} value={f.operator}
                        onChange={e => set(k, { operator: e.target.value as FilterOperator, value: filterNeedsValue(e.target.value as FilterOperator) ? f.value : '' })}>
                        {(Object.keys(FILTER_OPERATOR_LABEL) as FilterOperator[]).map(o => <option key={o} value={o}>{FILTER_OPERATOR_LABEL[o]}</option>)}
                      </select>
                    </td>
                    <td className={`${TD} py-2`}>
                      <input aria-label={`Giá trị lọc ${k + 1} ${name}`} className={INPUT_CLS} value={f.value} disabled={!filterNeedsValue(f.operator)}
                        placeholder={filterNeedsValue(f.operator) ? (f.operator === 'in' ? 'Giá trị 1; Giá trị 2' : 'Nhập giá trị') : ''}
                        onChange={e => set(k, { value: e.target.value })} />
                    </td>
                    <td className={`${TD} py-2 text-center`}>
                      <div className="h-10 inline-flex items-center">
                        <RowIconAction label="Xóa điều kiện lọc" onClick={() => onChange(list.filter((_, n) => n !== k))}><Trash2 className="w-4 h-4" /></RowIconAction>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <button type="button" className={`${BTN_OUTLINE_BLUE} ${list.length ? '' : ''}`} onClick={() => onChange([...list, emptyWhere()])}>
          <Plus className="w-4 h-4" /> Thêm điều kiện lọc
        </button>
      </>
    );
  };

  // Union: 1 bảng điều kiện lọc chung, cột "Áp dụng cho" = Kết quả sau khi gộp (WHERE ngoài) hoặc 1 bảng nguồn (WHERE trong câu SELECT con)
  const RESULT_SCOPE = '__result';
  const renderUnionWhere = () => {
    const rows = [
      ...cfg.sources.flatMap(src => (cfg.sourceFilters[src.datasetId] || []).map((f, idx) => ({ scope: src.datasetId, idx, f }))),
      ...cfg.filters.map((f, idx) => ({ scope: RESULT_SCOPE, idx, f })),
    ];
    const listOf = (c: MergeConfig, scope: string) => (scope === RESULT_SCOPE ? c.filters : c.sourceFilters[scope] || []);
    const withList = (c: MergeConfig, scope: string, list: WhereCondition[]): MergeConfig =>
      scope === RESULT_SCOPE ? { ...c, filters: list } : { ...c, sourceFilters: { ...c.sourceFilters, [scope]: list } };
    const setRow = (scope: string, idx: number, patch: Partial<WhereCondition>) =>
      setCfg(prev => withList(prev, scope, listOf(prev, scope).map((f, n) => (n === idx ? { ...f, ...patch } : f))));
    const removeRow = (scope: string, idx: number) => setCfg(prev => withList(prev, scope, listOf(prev, scope).filter((_, n) => n !== idx)));
    // Đổi phạm vi: chuyển dòng sang danh sách mới, chọn lại cột
    const moveRow = (scope: string, idx: number, to: string) => setCfg(prev => {
      const f = listOf(prev, scope)[idx];
      const removed = withList(prev, scope, listOf(prev, scope).filter((_, n) => n !== idx));
      return withList(removed, to, [...listOf(removed, to), { ...f, field: '' }]);
    });
    const scopeLabel = (scope: string) => (scope === RESULT_SCOPE ? 'Kết quả sau khi gộp' : findDataset(scope)?.name || scope);
    return (
      <>
        {rows.length > 0 && (
          <div className={`${TABLE_WRAP_CLS} mb-3`}>
            <table className="w-full border-collapse collection-table text-[13px]">
              <thead className={TABLE_HEAD_BG}>
                <tr className={TABLE_HEAD_ROW_CLS}>
                  <th className={`${TH} w-14 !text-center`}>STT</th>
                  <th className={`${TH} w-[230px]`}>Áp dụng cho</th>
                  <th className={TH}>Cột</th>
                  <th className={`${TH} w-[210px]`}>Điều kiện</th>
                  <th className={TH}>Giá trị</th>
                  <th className={`${TH} w-[80px] !text-center`}>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ scope, idx, f }, k) => {
                  const options = scope === RESULT_SCOPE ? resultCols : tableColumns(scope);
                  return (
                    <tr key={`${scope}-${idx}`} className={EDIT_ROW}>
                      <td className={`${TD} py-2 leading-10 text-center`}>{k + 1}</td>
                      <td className={`${TD} py-2`}>
                        <select aria-label={`Áp dụng cho điều kiện ${k + 1}`} className={INPUT_CLS} value={scope}
                          onChange={e => { if (e.target.value !== scope) moveRow(scope, idx, e.target.value); }}>
                          <option value={RESULT_SCOPE}>{scopeLabel(RESULT_SCOPE)}</option>
                          {cfg.sources.map(src => <option key={src.datasetId} value={src.datasetId}>{scopeLabel(src.datasetId)}</option>)}
                        </select>
                      </td>
                      <td className={`${TD} py-2`}>
                        <select aria-label={`Cột lọc ${k + 1}`} className={INPUT_CLS} value={f.field} onChange={e => setRow(scope, idx, { field: e.target.value })}>
                          <option value="" disabled hidden>-- Chọn cột --</option>
                          {options.map(o => <option key={o.ref} value={o.ref}>{o.label} ({o.type})</option>)}
                        </select>
                      </td>
                      <td className={`${TD} py-2`}>
                        <select aria-label={`Điều kiện lọc ${k + 1}`} className={INPUT_CLS} value={f.operator}
                          onChange={e => setRow(scope, idx, { operator: e.target.value as FilterOperator, value: filterNeedsValue(e.target.value as FilterOperator) ? f.value : '' })}>
                          {(Object.keys(FILTER_OPERATOR_LABEL) as FilterOperator[]).map(o => <option key={o} value={o}>{FILTER_OPERATOR_LABEL[o]}</option>)}
                        </select>
                      </td>
                      <td className={`${TD} py-2`}>
                        <input aria-label={`Giá trị lọc ${k + 1}`} className={INPUT_CLS} value={f.value} disabled={!filterNeedsValue(f.operator)}
                          placeholder={filterNeedsValue(f.operator) ? (f.operator === 'in' ? 'Giá trị 1; Giá trị 2' : 'Nhập giá trị') : ''}
                          onChange={e => setRow(scope, idx, { value: e.target.value })} />
                      </td>
                      <td className={`${TD} py-2 text-center`}>
                        <div className="h-10 inline-flex items-center">
                          <RowIconAction label="Xóa điều kiện lọc" onClick={() => removeRow(scope, idx)}><Trash2 className="w-4 h-4" /></RowIconAction>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <button type="button" className={BTN_OUTLINE_BLUE} onClick={() => update({ filters: [...cfg.filters, emptyWhere()] })}>
          <Plus className="w-4 h-4" /> Thêm điều kiện lọc
        </button>
      </>
    );
  };

  // --- Bước 5: bảng đích & ánh xạ ---
  const hasMapping = Object.values(cfg.mappings).some(mappingFilled) || !!cfg.targetKey.column;
  const confirmTargetChange = (apply: () => void) => {
    if (hasMapping) ask('Đổi bảng đích', 'Phần ánh xạ đã nhập sẽ bị xóa. Bạn có muốn tiếp tục?', 'Đổi bảng', apply);
    else apply();
  };
  const resetMapping = { mappings: {}, targetKey: { mode: 'auto' as const, column: '' }, duplicateTimeColumn: '' };
  const changeTableMode = (m: 'existing' | 'new') => confirmTargetChange(() => {
    setTableMode(m);
    setCfg(prev => ({
      ...prev, targetTable: '', ...resetMapping,
      ...(m === 'new' ? suggestTable(prev) : {}),
    }));
  });
  const setNewCol = (i: number, patch: Partial<MergeTargetColumn>) => setCfg(prev => {
    const cols = prev.newTableColumns || [];
    const old = cols[i];
    const next = cols.map((c, k) => (k === i ? { ...c, ...patch } : patch.isKey ? { ...c, isKey: false } : c));
    const mappings = { ...prev.mappings };
    // Đổi tên cột → chuyển ánh xạ theo tên mới; cột thành khóa chính → lấy theo Khóa chính, bỏ ánh xạ thường
    if (patch.name !== undefined && old && old.name !== patch.name && mappings[old.name]) {
      mappings[patch.name] = mappings[old.name];
      delete mappings[old.name];
    }
    let targetKey = prev.targetKey;
    if (patch.isKey) {
      const oldKey = cols.find(c => c.isKey);
      if (oldKey && oldKey !== old && prev.targetKey.mode === 'column' && prev.targetKey.column)
        mappings[oldKey.name] = { mode: 'column', columns: [prev.targetKey.column], value: '' };
      const ref = mappings[next[i].name]?.columns[0];
      targetKey = ref ? { mode: 'column', column: ref } : { mode: 'auto', column: '' };
      delete mappings[next[i].name];
    }
    return { ...prev, newTableColumns: next, mappings, targetKey };
  });
  const removeNewCol = (i: number) => setCfg(prev => {
    const cols = prev.newTableColumns || [];
    const mappings = { ...prev.mappings };
    delete mappings[cols[i].name];
    return { ...prev, newTableColumns: cols.filter((_, k) => k !== i), mappings };
  });
  const mapOf = (col: string) => cfg.mappings[col] || emptyMapping();
  const setMap = (col: string, patch: Partial<ColumnMapping>) => update({ mappings: { ...cfg.mappings, [col]: { ...mapOf(col), ...patch } } });
  // Ánh xạ tự động chỉ khi hệ thống tạo cột cho bảng mới; bảng có sẵn và cột người dùng thêm thì ánh xạ thủ công
  const recreateColumns = () => {
    const apply = () => update(suggestTable(cfg));
    if ((cfg.newTableColumns || []).length) ask('Tạo lại cột', 'Danh sách cột và ánh xạ hiện tại sẽ được tạo lại theo kết quả kết hợp. Bạn có muốn tiếp tục?', 'Tạo lại', apply);
    else apply();
  };
  const keyWarnings = (): string[] => {
    if (cfg.targetKey.mode !== 'column' || !cfg.targetKey.column) return [];
    const w: string[] = [];
    if (!isSourceKeyColumn(cfg, cfg.targetKey.column)) w.push('Cột này không phải khóa nguồn: giá trị có thể thay đổi hoặc trùng, khi đổi thì khóa của dòng đổi theo.');
    if (hasUnionOrFull(cfg)) w.push('Cấu hình có Union / Full Join: giá trị khóa có thể trùng hoặc trống. Nên dùng Tự động.');
    if (isOptionalColumn(cfg, cfg.targetKey.column)) w.push('Cột có thể trống do kiểu nối: dòng trống khóa sẽ không được ghi.');
    return w;
  };

  // --- Kiểm tra từng bước ---
  const validate = (s: number, c: MergeConfig = cfg): boolean => {
    const e: Record<string, string> = {};
    if (s === 1) {
      if (!c.name.trim()) e.name = 'Tên cấu hình không được để trống';
      if (!c.code.trim()) e.code = 'Mã cấu hình không được để trống';
    }
    if (s === 2) {
      if (c.sources.length < 2) e.sources = 'Cần chọn tối thiểu 2 bảng dữ liệu để hợp nhất';
    }
    if (s === 3) {
      const unsaved = c.sources.filter(x => hasUnsavedRules(x.rules));
      const bad = c.sources.filter(x => (x.rules || []).some(ruleIncomplete));
      if (unsaved.length) e.rules = `Còn quy tắc chưa lưu ở nguồn: ${unsaved.map(x => findDataset(x.datasetId)?.name).join(', ')}`;
      else if (bad.length) e.rules = `Quy tắc xử lý chưa nhập đầy đủ ở nguồn: ${bad.map(x => findDataset(x.datasetId)?.name).join(', ')}`;
    }
    if (s === 4) {
      if (c.combineType === 'join') {
        if (!c.baseTable) e.combine = 'Vui lòng chọn bảng chính';
        else if (!c.joins.length) e.combine = 'Cần ít nhất 1 bảng nối thêm';
        c.joins.forEach((j, i) => {
          if (!j.table) e[`join-${i}`] = 'Vui lòng chọn bảng';
          else if (!j.conditions.length) e[`join-${i}`] = 'Cần ít nhất 1 điều kiện ghép';
          else if (!j.conditions.every(conditionFilled)) e[`join-${i}`] = 'Vui lòng nhập đủ 2 vế của mỗi điều kiện ghép';
          else if (j.conditions[0].rightKind !== 'column') e[`join-${i}`] = 'Dòng ON phải chọn cột của bảng phía trên và cột của bảng nối';
        });
      } else {
        const names = c.unionColumns.map(u => u.name.trim().toUpperCase());
        if (!c.unionColumns.length) e.union = 'Cần ít nhất 1 cột ghép';
        else if (names.some(n => !n)) e.union = 'Vui lòng nhập tên cột kết quả';
        else if (new Set(names).size !== names.length) e.union = 'Tên cột kết quả bị trùng';
        else if (c.unionColumns.some(u => !Object.values(u.refs).some(Boolean))) e.union = 'Mỗi cột kết quả cần lấy từ ít nhất 1 nguồn';
      }
      if (c.combineType === 'join' && c.joins.length && !c.selectColumns.length) e.select = 'Vui lòng chọn ít nhất 1 cột lấy ra';
      const badWhere = (l: WhereCondition[] = []) => l.some(f => !f.field || (filterNeedsValue(f.operator) && !f.value.trim()));
      if (badWhere(c.filters)) e.where = 'Điều kiện lọc chưa đủ cột / giá trị';
      if (c.combineType === 'union') {
        const bad = c.sources.filter(x => badWhere(c.sourceFilters[x.datasetId]));
        if (bad.length) e.sourceWhere = `Điều kiện lọc chưa đủ cột / giá trị ở bảng: ${bad.map(x => findDataset(x.datasetId)?.name).join(', ')}`;
      }
      const okOrder = new Set((c.combineType === 'join' ? allJoinColumns(c) : resultColumns(c)).map(o => o.ref));
      if (c.orderBy.some(o => !o.field)) e.order = 'Vui lòng chọn cột sắp xếp';
      else if (c.orderBy.some(o => !okOrder.has(o.field))) e.order = 'Cột sắp xếp không còn trong kết quả kết hợp';
      const unused = c.sources.filter(x => !usedSources(c).has(x.datasetId));
      if (!e.combine && !e.union && unused.length) e.combine = `Nguồn chưa tham gia kết hợp: ${unused.map(x => findDataset(x.datasetId)?.name).join(', ')}`;
    }
    if (s === 5) {
      if (!c.targetDbId) e.targetDb = 'Vui lòng chọn CSDL đích';
      if (tableMode === 'existing' && !c.targetTable) e.targetTable = 'Vui lòng chọn bảng đích';
      if (tableMode === 'new') {
        const cols = c.newTableColumns || [];
        if (!newTableName.trim()) e.targetTable = 'Tên bảng mới không được để trống';
        if (!cols.length) e.columns = 'Bảng mới cần ít nhất 1 cột';
        else if (cols.some(x => !x.name.trim() || !x.type.trim())) e.columns = 'Vui lòng nhập đủ tên cột và kiểu dữ liệu';
        else if (new Set(cols.map(x => x.name.trim().toUpperCase())).size !== cols.length) e.columns = 'Tên cột bị trùng';
        else if (!cols.some(x => x.isKey)) e.columns = 'Vui lòng chọn 1 cột làm khóa chính cho bảng mới';
        else if (cols.filter(x => x.isKey).length !== 1) e.columns = 'Bảng cần đúng 1 cột khóa chính';
      } else if (c.targetTable && !targetColumns.some(x => x.isKey)) e.columns = 'Bảng đích chưa có khóa chính, không thể dùng làm đích hợp nhất';
      if (keyCol && c.targetKey.mode === 'column' && !c.targetKey.column) e.key = 'Vui lòng chọn cột làm khóa chính';
      const missing = targetColumns.filter(t => !t.isKey && !t.nullable && t.name && !mappingFilled(c.mappings[t.name]));
      if (missing.length) e.mapping = `Cột không cho phép trống chưa được ánh xạ: ${missing.map(t => t.name).join(', ')}`;
      if (c.targetKey.mode === 'column' && c.duplicateRule === 'latest' && !c.duplicateTimeColumn) e.dup = 'Vui lòng chọn cột căn cứ thời gian';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const prepareFor = (target: number) => {
    if (target >= 4) setCfg(prev => ensureCombine(prev));
    if (target >= 5 && tableMode === 'new' && !(cfg.newTableColumns || []).length) setCfg(prev => ({ ...prev, ...suggestTable(prev) }));
    if (target >= 3 && !selectedIds.includes(ruleSource)) setRuleSource(cfg.sources[0]?.datasetId || '');
  };
  const goNext = () => {
    if (!validate(step)) return;
    if (step === 5 && tableMode === 'new') update({ targetTable: newTableName.trim().toUpperCase() });
    prepareFor(step + 1);
    setStep(step + 1);
  };
  const goTo = (target: number) => {
    if (target <= step) { setErrors({}); setStep(target); return; }
    for (let s = step; s < target; s++) {
      if (!validate(s)) { setStep(s); return; }
      prepareFor(s + 1);
    }
    setStep(target);
  };
  const save = (activate: boolean) => {
    if (!validate(1)) { setStep(1); return; }
    const unsavedSrc = cfg.sources.find(x => hasUnsavedRules(x.rules));
    if (unsavedSrc) {
      validate(3);
      setStep(3);
      setRuleSource(unsavedSrc.datasetId);
      toast.warning(`Còn quy tắc chưa lưu ở nguồn ${findDataset(unsavedSrc.datasetId)?.name}`);
      return;
    }
    const newCols = cfg.newTableColumns || [];
    if (!activate && tableMode === 'new' && newCols.length && !newCols.some(x => x.isKey)) {
      setStep(5);
      setErrors({ columns: 'Vui lòng chọn 1 cột làm khóa chính cho bảng mới' });
      toast.warning('Vui lòng chọn 1 cột làm khóa chính cho bảng mới');
      return;
    }
    if (activate) {
      for (let s = 2; s < LAST_STEP; s++) if (!validate(s)) { setStep(s); toast.warning('Cấu hình chưa đầy đủ, chưa thể kích hoạt'); return; }
    }
    const targetTable = tableMode === 'new' ? newTableName.trim().toUpperCase() : cfg.targetTable;
    onSave({ ...cfg, targetTable, newTableColumns: tableMode === 'new' ? cfg.newTableColumns : undefined }, activate);
  };

  const targetDb = initialTargetDatabases.find(d => d.id === cfg.targetDbId);
  const errorBox = (key: string) => errors[key] && <p className={ERROR_TEXT}>{errors[key]}</p>;
  const ruleDs = findDataset(ruleSource);
  const keyText = cfg.targetKey.mode === 'auto' ? 'Tự động' : columnLabel(cfg, cfg.targetKey.column) || '-';

  const footer = (
    <div className="flex items-center justify-between w-full gap-3">
      <button type="button" onClick={onClose} className={BTN_CANCEL}>Hủy</button>
      <div className="flex items-center gap-3">
        {step > 1 && <button type="button" onClick={() => { setErrors({}); setStep(step - 1); }} className={BTN_OUTLINE}>Quay lại</button>}
        {step > 1 && <button type="button" onClick={() => save(false)} className={BTN_OUTLINE_BLUE}>Lưu nháp</button>}
        {step < LAST_STEP && <button type="button" onClick={goNext} className={BTN_PRIMARY}>Tiếp theo</button>}
        {step === LAST_STEP && <button type="button" onClick={() => save(true)} className={BTN_PRIMARY}>Lưu và kích hoạt</button>}
      </div>
    </div>
  );

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={initial ? 'Chỉnh sửa cấu hình hợp nhất' : 'Thêm mới cấu hình hợp nhất'}
      subtitle="Gộp nhiều bộ dữ liệu vào cùng một bảng CSDL đích"
      maxWidth="max-w-[1200px]"
      className="h-[90vh]"
      customHeaderIcon={
        <div className="w-10 h-10 shrink-0 rounded-lg bg-[#EAF3FF] flex items-center justify-center text-blue-600 mr-3">
          <Rows3 className="w-5 h-5" />
        </div>
      }
      footer={footer}
    >
      <div className="flex flex-col gap-6">
        {/* Thanh bước */}
        <div className="flex items-center justify-between w-full">
          {STEPS.map((item, index) => {
            const isActive = step === item.s;
            const isCompleted = step > item.s;
            return (
              <div key={item.s} className="flex items-center flex-1 last:flex-none">
                <button type="button" onClick={() => goTo(item.s)} className="flex items-center gap-2 group cursor-pointer rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                  <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center border-2 transition-colors ${isActive ? 'border-[#155DFC] bg-[#155DFC] text-white' : isCompleted ? 'border-[#155DFC] bg-white text-[#155DFC]' : 'border-[#E2E8F0] bg-white text-[#94A3B8] group-hover:text-[#155DFC]'}`}>
                    {isCompleted ? <Check className="w-4 h-4" /> : <item.icon className="w-4 h-4" />}
                  </div>
                  <div className="flex-col text-left hidden sm:flex">
                    <span className={`text-[12px] ${isActive || isCompleted ? 'text-[#155DFC]' : 'text-[#64748B]'}`}>Bước {item.s}</span>
                    <span className={`text-[13px] font-medium whitespace-nowrap ${isActive || isCompleted ? 'text-[#020817]' : 'text-[#64748B]'}`}>{item.label}</span>
                  </div>
                </button>
                {index < STEPS.length - 1 && (
                  <div className="flex-1 mx-3 flex items-center">
                    <div className={`h-0.5 w-full rounded-full transition-colors ${isCompleted ? 'bg-[#155DFC]' : 'bg-[#E2E8F0]'}`} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ① Thông tin chung */}
        {step === 1 && (
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <label className={LABEL_CLS}>Tên cấu hình <span className={REQUIRED_MARK}>*</span></label>
              <input className={`${INPUT_CLS} ${errors.name ? '!border-[#DC2626]' : ''}`} placeholder="Nhập tên cấu hình hợp nhất"
                value={cfg.name} onChange={e => update({ name: e.target.value })} />
              {errorBox('name')}
            </div>
            <div>
              <label className={LABEL_CLS}>Mã cấu hình <span className={REQUIRED_MARK}>*</span></label>
              <input className={`${INPUT_CLS} ${errors.code ? '!border-[#DC2626]' : ''}`} placeholder="VD: HN_CONG_DAN" disabled={locked}
                value={cfg.code} onChange={e => update({ code: e.target.value.toUpperCase().replace(/\s+/g, '_') })} />
              {errorBox('code')}
            </div>
            <div className="col-span-2">
              <label className={LABEL_CLS}>Mô tả</label>
              <textarea rows={3} className={`${INPUT_CLS} !h-auto py-2`} placeholder="Nhập mô tả mục đích hợp nhất"
                value={cfg.description} onChange={e => update({ description: e.target.value })} />
            </div>
          </div>
        )}

        {locked && LOCKED_STEPS.includes(step) && (
          <p className="flex items-start gap-2 p-3 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] text-[13px] text-[#92400E]">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Cấu hình đã ghi <strong className="font-medium">{initial!.dataCount.toLocaleString('vi-VN')}</strong> bản ghi vào bảng đích nên bước này chỉ xem. Muốn chọn lại nguồn, kết hợp, bảng đích hoặc ánh xạ, vui lòng <strong className="font-medium">Xóa dữ liệu</strong> trước.</span>
          </p>
        )}
        <fieldset disabled={locked && LOCKED_STEPS.includes(step)} className="min-w-0">
        {/* ② Chọn nguồn – danh sách bảng đã chọn; thêm bằng popup theo Loại nguồn / CSDL nguồn */}
        {step === 2 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h4 className={SECTION_TITLE + ' !mb-0'}>Bảng dữ liệu nguồn ({cfg.sources.length})</h4>
              <button type="button" onClick={openAdd} className={BTN_PRIMARY}>
                <Plus className="w-4 h-4" /> Thêm mới
              </button>
            </div>
            <div className={TABLE_WRAP_CLS}>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse collection-table text-[13px]">
                  <thead className={TABLE_HEAD_BG}>
                    <tr className={TABLE_HEAD_ROW_CLS}>
                      <th className={`${TH} w-14 !text-center`}>STT</th>
                      <th className={`${TH} min-w-[180px]`}>Tên bảng dữ liệu</th>
                      <th className={TH}>Hệ thống nguồn</th>
                      <th className={`${TH} min-w-[240px]`}>Dịch vụ thu thập</th>
                      <th className={TH}>Thu thập gần nhất</th>
                      <th className={TH}>Trạng thái dữ liệu</th>
                      <th className={`${TH} w-[80px] !text-center`}>Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cfg.sources.length === 0 && (
                      <tr><td colSpan={7} className="py-8 text-center text-[13px] text-[#64748B]">Chưa có bảng dữ liệu – bấm Thêm mới để chọn</td></tr>
                    )}
                    {cfg.sources.map((src, i) => {
                      const d = findDataset(src.datasetId);
                      if (!d) return null;
                      return (
                        <tr key={d.id} className={ROW}>
                          <td className={`${TD} text-center`}>{i + 1}</td>
                          <td className={`${TD} max-w-[240px]`}><TruncatedText text={d.name} /></td>
                          <td className={`${TD} max-w-[220px]`}><TruncatedText text={d.sourceDb} /></td>
                          <td className={`${TD} max-w-[320px]`}><TruncatedText text={d.serviceName} /></td>
                          <td className={`${TD} whitespace-nowrap`}>{d.processedAt || <span className="text-[#64748B]">Chưa có dữ liệu thu thập</span>}</td>
                          <td className={TD}><Badge label={COLLECT_DATA_STATUS_LABEL[d.dataStatus]} /></td>
                          <td className={`${TD} text-center`}>
                            <RowIconAction label="Xóa" disabledReason={removeBlockReason(d.id)} onClick={() => removeSource(d.id)}>
                              <Trash2 className="w-4 h-4" />
                            </RowIconAction>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className={HINT}>
                {cfg.sources.length > 0 && <>Loại nguồn: <strong className="text-[#020817]">{getSourceGroup(cfg.sources)}</strong> · </>}Chọn tối thiểu 2 bảng
              </span>
              {errorBox('sources')}
            </div>
          </div>
        )}

        {/* ③ Xử lý nguồn */}
        {step === 3 && (
          <div className="space-y-4">
            <div role="tablist" aria-label="Nguồn cần xử lý" className="flex items-center gap-2 flex-wrap">
              {cfg.sources.map(s => {
                const c = countRules(s.rules);
                const total = c.clean + c.standardize + c.transform;
                const active = ruleSource === s.datasetId;
                return (
                  <button key={s.datasetId} type="button" role="tab" aria-selected={active} onClick={() => setRuleSource(s.datasetId)}
                    className={`h-10 px-3 inline-flex items-center gap-2 rounded-lg border text-[13px] font-medium transition-colors ${BTN_FOCUS} ${active ? 'bg-[#EAF3FF] border-[#BFDBFE] text-blue-600' : 'bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]'}`}>
                    {findDataset(s.datasetId)?.name}
                    <span className={`min-w-6 h-5 px-1.5 rounded-full text-[12px] inline-flex items-center justify-center ${total ? 'bg-blue-600 text-white' : 'bg-[#F1F5F9] text-[#64748B]'}`}>{total}</span>
                  </button>
                );
              })}
            </div>
            {errorBox('rules')}
            {ruleDs && (
              <MergeSourceRules
                dataset={ruleDs}
                rules={cfg.sources.find(s => s.datasetId === ruleSource)?.rules || []}
                onChange={rules => {
                  updateSource(ruleSource, { rules });
                  // đang báo lỗi bước ③ → kiểm tra lại ngay để thông báo khớp trạng thái mới (vd: vừa Lưu quy tắc)
                  if (errors.rules) validate(3, { ...cfg, sources: cfg.sources.map(s => (s.datasetId === ruleSource ? { ...s, rules } : s)) });
                }}
                showErrors={!!errors.rules}
              />
            )}
          </div>
        )}

        {/* ④ Kết hợp – mỗi cấu hình 1 loại: Join (bảng chính + các bảng nối) hoặc Union (ghép cột các nguồn) */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <div className={LABEL_CLS}>Loại kết hợp <span className={REQUIRED_MARK}>*</span></div>
              <div role="radiogroup" aria-label="Loại kết hợp" className="flex items-center gap-8 h-10">
                {(['join', 'union'] as CombineType[]).map(t => (
                  <label key={t} className="inline-flex items-center gap-2 text-[13px] text-[#020817] cursor-pointer">
                    <input type="radio" name="combine-type" className={CHECKBOX} checked={cfg.combineType === t} onChange={() => changeCombineType(t)} />
                    <span className="font-medium">{COMBINE_TITLE[t]}</span>
                    <span className="text-[#64748B]">· {COMBINE_DESC[t]}</span>
                  </label>
                ))}
              </div>
            </div>

            {cfg.combineType === 'join' && (
              <>
                <div className="grid grid-cols-2 gap-x-6">
                  <div>
                    <label className={LABEL_CLS}>Bảng chính <span className={REQUIRED_MARK}>*</span></label>
                    <select aria-label="Bảng chính" className={INPUT_CLS} value={cfg.baseTable} onChange={e => changeBase(e.target.value)}>
                      <option value="" disabled hidden>-- Chọn bảng --</option>
                      {cfg.sources.map(s => <option key={s.datasetId} value={s.datasetId}>{findDataset(s.datasetId)?.name}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className={LABEL_CLS}>Bảng nối thêm <span className={REQUIRED_MARK}>*</span></div>
                    <button type="button" onClick={suggestConditions} className={`${BTN_OUTLINE_BLUE} !h-8`}>
                      <Sparkles className="w-4 h-4" /> Gợi ý điều kiện
                    </button>
                  </div>
                  <div className={TABLE_WRAP_CLS}>
                    <table className="w-full border-collapse collection-table text-[13px]">
                      <thead className={TABLE_HEAD_BG}>
                        <tr className={TABLE_HEAD_ROW_CLS}>
                          <th className={`${TH} w-14 !text-center`}>STT</th>
                          <th className={`${TH} w-[150px]`}>Kiểu nối</th>
                          <th className={`${TH} w-[240px]`}>Bảng</th>
                          <th className={TH}>Điều kiện ghép</th>
                          <th className={`${TH} w-[96px] !text-center`}>Thao tác</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cfg.joins.length === 0 && <tr><td colSpan={5} className="py-6 text-center text-[13px] text-[#64748B]">Chưa có bảng nối</td></tr>}
                        {cfg.joins.map((j, i) => {
                          const open = !!errors[`join-${i}`] || !!openJoins[j.id];
                          const before = columnsBeforeJoin(cfg, i);
                          const own = j.table ? tableColumns(j.table) : [];
                          const typeOf = (ref: string) => [...before, ...own].find(c => c.ref === ref)?.type;
                          const hasCond = j.conditions.some(conditionFilled);
                          return (
                            <Fragment key={j.id}>
                              <tr className={`${EDIT_ROW} ${open ? '!border-b-0' : ''}`}>
                                <td className={`${TD} py-2 leading-10 text-center`}>{i + 1}</td>
                                <td className={`${TD} py-2`}>
                                  <select aria-label={`Kiểu nối, bảng nối ${i + 1}`} className={INPUT_CLS} value={j.type} onChange={e => setJoin(i, { type: e.target.value as JoinType })}>
                                    {(Object.keys(JOIN_TYPE_LABEL) as JoinType[]).map(k => <option key={k} value={k} title={JOIN_TYPE_DESC[k]}>{JOIN_TYPE_LABEL[k]}</option>)}
                                  </select>
                                </td>
                                <td className={`${TD} py-2`}>
                                  <select aria-label={`Bảng nối ${i + 1}`} className={INPUT_CLS} value={j.table} onChange={e => changeJoinTable(i, e.target.value)}>
                                    <option value="" disabled hidden>-- Chọn bảng --</option>
                                    {selectedIds.filter(id => id === j.table || unusedSources.includes(id)).map(id => <option key={id} value={id}>{findDataset(id)?.name}</option>)}
                                  </select>
                                </td>
                                <td className={`${TD} py-2 max-w-0`}>
                                  <div className="min-h-10 flex items-center">
                                    {/* Câu lệnh: LEFT JOIN Bảng / ON a = b / AND c = 1 */}
                                    {hasCond
                                      ? <div className="py-1 whitespace-pre-wrap break-words leading-5">{sqlJoinLines(j).join('\n')}</div>
                                      : <span className="text-[#D97706]">Chưa có điều kiện ghép</span>}
                                  </div>
                                  {errorBox(`join-${i}`)}
                                </td>
                                <td className={`${TD} py-2 text-center whitespace-nowrap`}>
                                  <div className="inline-flex items-center gap-1 h-10">
                                    <RowIconAction label={open ? 'Thu gọn' : 'Sửa điều kiện ghép'} onClick={() => setOpenJoins(prev => ({ ...prev, [j.id]: !open }))}>
                                      {open ? <ChevronUp className="w-4 h-4" /> : <SquarePen className="w-4 h-4" />}
                                    </RowIconAction>
                                    <RowIconAction label="Xóa bảng nối" onClick={() => removeJoin(i)}><Trash2 className="w-4 h-4" /></RowIconAction>
                                  </div>
                                </td>
                              </tr>
                              {open && (
                                <tr className="border-b border-[#E0E0E0] last:border-b-0">
                                  <td />
                                  <td colSpan={4} className="pb-4 pr-3">
                                    <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-3">
                                      {/* Dòng 1 cố định ON (cột = cột, cột dùng để join); các dòng thêm sau: cột so với giá trị */}
                                      <div className={TABLE_WRAP_CLS}>
                                      <table className="w-full border-collapse collection-table text-[13px]">
                                        <thead className={TABLE_HEAD_BG}>
                                          <tr className={TABLE_HEAD_ROW_CLS}>
                                            <th className={`${TH} w-14 !text-center`}>STT</th>
                                            <th className={`${TH} w-[90px]`}>Mệnh đề</th>
                                            <th className={TH}>Cột</th>
                                            <th className={`${TH} w-[110px]`}>Điều kiện</th>
                                            <th className={TH}>Cột {operandLabel(j.table)} / Giá trị</th>
                                            <th className={`${TH} w-[80px] !text-center`}>Thao tác</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {j.conditions.map((c, k) => {
                                            const isOn = k === 0;
                                            const lt = typeOf(c.left);
                                            const rt = isOn ? typeOf(c.right) : undefined;
                                            const mismatch = lt && rt && typeFamily(lt) !== typeFamily(rt);
                                            return (
                                              <tr key={k} className={EDIT_ROW}>
                                                <td className={`${TD} py-2 leading-10 text-center`}>{k + 1}</td>
                                                <td className={`${TD} py-2`}>
                                                  <input aria-label={`Mệnh đề ${k + 1} bảng nối ${i + 1}`} className={`${INPUT_CLS} ${VIEW_FIELD_CLS}`} disabled value={isOn ? 'ON' : 'AND'} />
                                                </td>
                                                <td className={`${TD} py-2`}>
                                                  <select aria-label={`Cột, điều kiện ${k + 1} bảng nối ${i + 1}`} className={INPUT_CLS} value={c.left} onChange={e => setOn(i, k, { left: e.target.value })}>
                                                    <option value="" disabled hidden>-- Chọn cột --</option>
                                                    {(isOn ? before : [...before, ...own]).map(o => <option key={o.ref} value={o.ref}>{o.label} ({o.type})</option>)}
                                                  </select>
                                                </td>
                                                <td className={`${TD} py-2`}>
                                                  {isOn ? (
                                                    <input aria-label={`Điều kiện ${k + 1} bảng nối ${i + 1}`} className={`${INPUT_CLS} ${VIEW_FIELD_CLS}`} disabled value="=" />
                                                  ) : (
                                                    <select aria-label={`Điều kiện ${k + 1} bảng nối ${i + 1}`} className={`${INPUT_CLS}`} value={c.operator} onChange={e => setOn(i, k, { operator: e.target.value as JoinOperator })}>
                                                      {JOIN_OPERATORS.map(o => <option key={o} value={o}>{o}</option>)}
                                                    </select>
                                                  )}
                                                </td>
                                                <td className={`${TD} py-2`}>
                                                  {isOn ? (
                                                    <select aria-label={`Cột bảng nối, điều kiện ${k + 1} bảng nối ${i + 1}`} className={INPUT_CLS} value={c.right} onChange={e => setOn(i, k, { right: e.target.value })}>
                                                      <option value="" disabled hidden>-- Chọn cột --</option>
                                                      {own.map(o => <option key={o.ref} value={o.ref}>{o.label} ({o.type})</option>)}
                                                    </select>
                                                  ) : (
                                                    <input aria-label={`Giá trị, điều kiện ${k + 1} bảng nối ${i + 1}`} className={INPUT_CLS} placeholder="VD: 1" value={c.value}
                                                      onChange={e => setOn(i, k, { value: e.target.value })} />
                                                  )}
                                                  {mismatch && <p className={WARN_TEXT}><AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" /> Khác kiểu dữ liệu</p>}
                                                </td>
                                                <td className={`${TD} py-2 text-center`}>
                                                  {!isOn && (
                                                    <div className="h-10 inline-flex items-center">
                                                      <RowIconAction label="Xóa điều kiện" onClick={() => setJoin(i, { conditions: j.conditions.filter((_, n) => n !== k) })}><Trash2 className="w-4 h-4" /></RowIconAction>
                                                    </div>
                                                  )}
                                                </td>
                                              </tr>
                                            );
                                          })}
                                        </tbody>
                                      </table>
                                      </div>
                                      <button type="button" className={`${BTN_OUTLINE_BLUE} !h-8`} onClick={() => setJoin(i, { conditions: [...j.conditions, emptyValueCondition()] })}>
                                        <Plus className="w-4 h-4" /> Thêm điều kiện
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </Fragment>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  <button type="button" onClick={addJoin} className={`${BTN_OUTLINE_BLUE} mt-3`} disabled={!unusedSources.length || !cfg.baseTable}>
                    <Plus className="w-4 h-4" /> Thêm bảng nối
                  </button>
                </div>

              </>
            )}

            {cfg.combineType === 'union' && (
              <div>
                <div className="flex items-end justify-between gap-4 mb-3">
                  <div className="w-[340px]">
                    <label className={LABEL_CLS}>Dòng trùng hoàn toàn</label>
                    <select aria-label="Dòng trùng hoàn toàn" className={INPUT_CLS} value={cfg.unionAll ? 'all' : 'distinct'} onChange={e => update({ unionAll: e.target.value === 'all' })}>
                      <option value="all">Giữ tất cả ({unionLabel(true)})</option>
                      <option value="distinct">Chỉ giữ 1 dòng ({unionLabel(false)})</option>
                    </select>
                  </div>
                  <button type="button" className={`${BTN_OUTLINE_BLUE} !h-8`} onClick={() => update({ unionColumns: autoUnionFor(cfg) })}>
                    <Sparkles className="w-4 h-4" /> Tự khớp theo tên
                  </button>
                </div>
                <div className={`${LABEL_CLS} mb-2`}>Ghép cột <span className={REQUIRED_MARK}>*</span></div>
                <div className={TABLE_WRAP_CLS}>
                  <div className="overflow-x-auto max-h-[380px] overflow-y-auto custom-scrollbar">
                    <table className="w-full border-collapse collection-table text-[13px]">
                      <thead className={`${TABLE_HEAD_BG} sticky top-0 z-[1]`}>
                        <tr className={TABLE_HEAD_ROW_CLS}>
                          <th className={`${TH} w-14 !text-center`}>STT</th>
                          <th className={`${TH} min-w-[200px]`}>Cột kết quả</th>
                          {cfg.sources.map(s => <th key={s.datasetId} className={`${TH} min-w-[180px]`}>{findDataset(s.datasetId)?.name}</th>)}
                          <th className={`${TH} w-[80px] !text-center`}>Thao tác</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cfg.unionColumns.length === 0 && <tr><td colSpan={cfg.sources.length + 3} className="py-6 text-center text-[13px] text-[#64748B]">Chưa có cột ghép</td></tr>}
                        {cfg.unionColumns.map((u, j) => (
                          <tr key={j} className={EDIT_ROW}>
                            <td className={`${TD} py-2 leading-10 text-center`}>{j + 1}</td>
                            <td className={`${TD} py-2`}>
                              <input aria-label={`Tên cột kết quả ${j + 1}`} className={`${INPUT_CLS}`} placeholder="VD: HO_TEN" value={u.name}
                                onChange={e => setUnionCol(j, { name: e.target.value.toUpperCase().replace(/\s+/g, '_') })} />
                            </td>
                            {cfg.sources.map(s => (
                              <td key={s.datasetId} className={`${TD} py-2`}>
                                <select aria-label={`Cột ${findDataset(s.datasetId)?.name}, dòng ${j + 1}`} className={INPUT_CLS} value={u.refs[s.datasetId] || ''}
                                  onChange={e => setUnionCol(j, { refs: { ...u.refs, [s.datasetId]: e.target.value } })}>
                                  <option value="">-- Để trống --</option>
                                  {(findDataset(s.datasetId)?.fields || []).map(f => <option key={f.name} value={f.name}>{f.name} ({f.type})</option>)}
                                </select>
                              </td>
                            ))}
                            <td className={`${TD} py-2 text-center`}>
                              <div className="h-10 inline-flex items-center">
                                <RowIconAction label="Xóa cột" onClick={() => update({ unionColumns: cfg.unionColumns.filter((_, k) => k !== j) })}><Trash2 className="w-4 h-4" /></RowIconAction>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                {errorBox('union')}
                <button type="button" className={`${BTN_OUTLINE_BLUE} mt-3`} onClick={() => update({ unionColumns: [...cfg.unionColumns, { name: '', refs: {} }] })}>
                  <Plus className="w-4 h-4" /> Thêm cột
                </button>
              </div>
            )}
            {errorBox('combine')}

            {/* Điều kiện lọc (WHERE): Join – trên kết quả nối; Union – 1 bảng chung, chọn Áp dụng cho (kết quả sau khi gộp / từng bảng) */}
            <div>
              <div className={`${LABEL_CLS} mb-2`}>Điều kiện lọc (WHERE)</div>
              {cfg.combineType === 'union'
                ? renderUnionWhere()
                : renderWhere(cfg.filters, allCols, list => update({ filters: list }), 'kết quả')}
              {errorBox('where')}
              {cfg.combineType === 'union' && errorBox('sourceWhere')}
            </div>

            {/* Cột lấy ra (SELECT): 1 danh sách TenBang.TenCot, mặc định không tick; cột đang dùng ở Ánh xạ thì khóa */}
            {cfg.combineType === 'join' && (
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className={LABEL_CLS}>
                    Cột lấy ra (SELECT) <span className={REQUIRED_MARK}>*</span>
                    <span className="ml-2 font-normal text-[#64748B]">Đã chọn {cfg.selectColumns.length}/{allCols.length} cột</span>
                  </div>
                  <input aria-label="Tìm cột lấy ra" className={`${INPUT_CLS} !w-[280px]`} placeholder="Tìm theo Bảng.Cột" value={selectKeyword}
                    onChange={e => setSelectKeyword(e.target.value)} />
                </div>
                <div className={TABLE_WRAP_CLS}>
                  <div className="max-h-[320px] overflow-y-auto custom-scrollbar">
                    <table className="w-full border-collapse collection-table text-[13px]">
                      <thead className={`${TABLE_HEAD_BG} sticky top-0 z-[1]`}>
                        <tr className={TABLE_HEAD_ROW_CLS}>
                          <th className={`${TH} w-14 !text-center`}>
                            <input type="checkbox" aria-label="Chọn tất cả cột" className={CHECKBOX} disabled={!visibleCols.length}
                              checked={visibleCols.length > 0 && visibleCols.every(o => cfg.selectColumns.includes(o.ref))}
                              ref={el => { if (el) el.indeterminate = visibleCols.some(o => cfg.selectColumns.includes(o.ref)) && !visibleCols.every(o => cfg.selectColumns.includes(o.ref)); }}
                              onChange={e => toggleAllSelect(e.target.checked)} />
                          </th>
                          <th className={TH}>Tên cột</th>
                          <th className={TH}>Kiểu dữ liệu</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visibleCols.length === 0 && <tr><td colSpan={3} className="py-6 text-center text-[13px] text-[#64748B]">{allCols.length ? 'Không tìm thấy cột phù hợp' : 'Chọn bảng chính và bảng nối trước'}</td></tr>}
                        {visibleCols.map(o => {
                          const checked = cfg.selectColumns.includes(o.ref);
                          const lockedCol = checked && usedInMapping(o.ref);
                          const box = (
                            <input type="checkbox" aria-label={`Chọn cột ${o.label}`} className={CHECKBOX} checked={checked} disabled={lockedCol}
                              onChange={() => toggleSelect(o.ref)} />
                          );
                          return (
                            <tr key={o.ref} className="h-10 bg-white border-b border-[#E0E0E0] last:border-b-0 hover:bg-[#F8FAFC]">
                              <td className={`${TD} text-center`}>
                                {lockedCol ? (
                                  <Tooltip>
                                    <TooltipTrigger asChild><span className="inline-flex">{box}</span></TooltipTrigger>
                                    <TooltipContent side="right" sideOffset={4} className={TOOLTIP_CLS}>Đang dùng ở Ánh xạ</TooltipContent>
                                  </Tooltip>
                                ) : box}
                              </td>
                              <td className={`${TD}`}>{o.label}</td>
                              <td className={`${TD} text-[#64748B]`}>{o.type}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
                {errorBox('select')}
              </div>
            )}

            {/* Sắp xếp (ORDER BY) */}
            <div>
              <div className={`${LABEL_CLS} mb-2`}>Sắp xếp (ORDER BY)</div>
              {cfg.orderBy.length > 0 && (
                <div className={`${TABLE_WRAP_CLS} mb-3`}>
                  <table className="w-full border-collapse collection-table text-[13px]">
                    <thead className={TABLE_HEAD_BG}>
                      <tr className={TABLE_HEAD_ROW_CLS}>
                        <th className={`${TH} w-14 !text-center`}>STT</th>
                        <th className={TH}>Cột</th>
                        <th className={`${TH} w-[220px]`}>Thứ tự</th>
                        <th className={`${TH} w-[80px] !text-center`}>Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cfg.orderBy.map((o, k) => (
                        <tr key={k} className={EDIT_ROW}>
                          <td className={`${TD} py-2 leading-10 text-center`}>{k + 1}</td>
                          <td className={`${TD} py-2`}>
                            <SearchableSelect value={o.field} onChange={v => setOrder(k, { field: v })} ariaLabel={`Cột sắp xếp ${k + 1}`}
                              options={orderOptions.filter(c => c.ref === o.field || !cfg.orderBy.some(x => x.field === c.ref)).map(c => ({ value: c.ref, label: `${c.label} (${c.type})` }))}
                              placeholder="-- Chọn cột --" searchPlaceholder="Tìm theo Bảng.Cột" contentClassName={POPOVER_Z} />
                          </td>
                          <td className={`${TD} py-2`}>
                            <select aria-label={`Thứ tự sắp xếp ${k + 1}`} className={INPUT_CLS} value={o.dir} onChange={e => setOrder(k, { dir: e.target.value as SortDir })}>
                              {(Object.keys(SORT_DIR_LABEL) as SortDir[]).map(d => <option key={d} value={d}>{SORT_DIR_LABEL[d]}</option>)}
                            </select>
                          </td>
                          <td className={`${TD} py-2 text-center`}>
                            <div className="h-10 inline-flex items-center">
                              <RowIconAction label="Xóa cột sắp xếp" onClick={() => update({ orderBy: cfg.orderBy.filter((_, n) => n !== k) })}><Trash2 className="w-4 h-4" /></RowIconAction>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {errorBox('order')}
              <button type="button" className={BTN_OUTLINE_BLUE} disabled={!orderOptions.length} onClick={() => update({ orderBy: [...cfg.orderBy, { field: '', dir: 'asc' }] })}>
                <Plus className="w-4 h-4" /> Thêm cột sắp xếp
              </button>
            </div>

            {/* Câu lệnh tương ứng – chỉ xem */}
            <div>
              <div className={`${LABEL_CLS} mb-2`}>Câu lệnh tương ứng</div>
              <pre className="p-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[13px] leading-5 text-[#020817] whitespace-pre-wrap break-words font-[inherit]">{sqlLines(cfg).join('\n')}</pre>
            </div>
          </div>
        )}

        {/* ⑤ Bảng đích & ánh xạ – mỗi cột đích 1 dòng: cấu trúc (bảng mới sửa được) + cách lấy giá trị từ kết quả kết hợp */}
        {step === 5 && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-x-6 gap-y-4">
              <div>
                <label className={LABEL_CLS}>CSDL đích <span className={REQUIRED_MARK}>*</span></label>
                <select aria-label="CSDL đích" className={INPUT_CLS} value={cfg.targetDbId}
                  onChange={e => { const v = e.target.value; confirmTargetChange(() => update({ targetDbId: v, ...(tableMode === 'existing' ? { targetTable: '', ...resetMapping } : {}) })); }}>
                  <option value="" disabled hidden>-- Chọn CSDL đích --</option>
                  {initialTargetDatabases.filter(d => d.status === 'active').map(d => (
                    <option key={d.id} value={d.id}>{d.name} ({d.type} · {d.host}:{d.port})</option>
                  ))}
                </select>
                {errorBox('targetDb')}
              </div>
              <div>
                <div className={LABEL_CLS}>Bảng đích <span className={REQUIRED_MARK}>*</span></div>
                <div role="radiogroup" aria-label="Bảng đích" className="flex items-center gap-6 h-10">
                  {(['existing', 'new'] as const).map(m => (
                    <label key={m} className="inline-flex items-center gap-2 text-[13px] text-[#020817] cursor-pointer">
                      <input type="radio" name="table-mode" className={CHECKBOX} checked={tableMode === m} onChange={() => changeTableMode(m)} />
                      {m === 'existing' ? 'Chọn bảng có sẵn' : 'Tạo bảng mới'}
                    </label>
                  ))}
                </div>
              </div>
              {tableMode === 'existing' ? (
                <div>
                  <label className={LABEL_CLS}>Bảng <span className={REQUIRED_MARK}>*</span></label>
                  <select aria-label="Bảng" className={INPUT_CLS} value={cfg.targetTable} disabled={!cfg.targetDbId}
                    onChange={e => { const v = e.target.value; confirmTargetChange(() => update({ targetTable: v, ...resetMapping })); }}>
                    <option value="" disabled hidden>-- Chọn bảng --</option>
                    {mergeTargetTables.filter(t => t.dbId === cfg.targetDbId).map(t => (
                      <option key={t.name} value={t.name}>{t.name} – {t.description}</option>
                    ))}
                  </select>
                  {errorBox('targetTable')}
                </div>
              ) : (
                <div>
                  <label className={LABEL_CLS}>Tên bảng mới <span className={REQUIRED_MARK}>*</span></label>
                  <input className={INPUT_CLS} placeholder="VD: HS_KHAI_SINH_HOP_NHAT" value={newTableName}
                    onChange={e => setNewTableName(e.target.value.toUpperCase().replace(/\s+/g, '_'))} />
                  {errorBox('targetTable')}
                </div>
              )}
            </div>

            {(tableMode === 'new' || cfg.targetTable) && (
              <>
                <div className="flex items-start justify-between gap-3">
                  <span />
                  {tableMode === 'new' && (
                    <button type="button" className={`${BTN_OUTLINE_BLUE} shrink-0`} onClick={recreateColumns}>
                      <Sparkles className="w-4 h-4" /> Tạo lại cột theo kết quả kết hợp
                    </button>
                  )}
                </div>
                {errorBox('columns')}
                {errorBox('mapping')}
                <div className={TABLE_WRAP_CLS}>
                  <div className="max-h-[420px] overflow-y-auto custom-scrollbar">
                    <table className="w-full border-collapse collection-table text-[13px]">
                      <thead className={`${TABLE_HEAD_BG} sticky top-0 z-[1]`}>
                        <tr className={TABLE_HEAD_ROW_CLS}>
                          <th className={`${TH} ${tableMode === 'new' ? 'w-[180px]' : ''}`}>Cột đích</th>
                          <th className={`${TH} ${tableMode === 'new' ? 'w-[160px]' : ''}`}>Kiểu dữ liệu</th>
                          <th className={`${TH} !text-center w-[80px]`}>Cho phép trống</th>
                          <th className={`${TH} !text-center w-[80px]`}>Khóa chính</th>
                          <th className={`${TH} w-[170px]`}>Cách lấy</th>
                          <th className={`${TH} min-w-[280px]`}>Giá trị nguồn</th>
                          {tableMode === 'new' && <th className={`${TH} w-[70px] !text-center`}>Thao tác</th>}
                        </tr>
                      </thead>
                      <tbody>
                        {targetColumns.map((t, i) => {
                          const m = mapOf(t.name);
                          const optionalOnly = !t.isKey && !t.nullable && m.mode !== 'fixed' && m.columns.length > 0 && m.columns.every(r => isOptionalColumn(cfg, r));
                          const missing = !!errors.mapping && !t.isKey && !t.nullable && !!t.name && !mappingFilled(cfg.mappings[t.name]);
                          return (
                            <tr key={tableMode === 'new' ? i : t.name} className={`${EDIT_ROW} ${t.isKey ? '!bg-[#F8FAFC]' : ''}`}>
                              {tableMode === 'new' ? (
                                <>
                                  <td className={`${TD} py-2`}>
                                    <input aria-label={`Tên cột ${i + 1}`} className={`${INPUT_CLS}`} value={t.name}
                                      onChange={e => setNewCol(i, { name: e.target.value.toUpperCase().replace(/\s+/g, '_') })} />
                                  </td>
                                  <td className={`${TD} py-2`}>
                                    <input aria-label={`Kiểu dữ liệu cột ${i + 1}`} className={`${INPUT_CLS}`} placeholder="VD: NVARCHAR2(200)" value={t.type}
                                      onChange={e => setNewCol(i, { type: e.target.value.toUpperCase() })} />
                                  </td>
                                  <td className={`${TD} py-2 text-center leading-10`}>
                                    <input type="checkbox" aria-label={`Cho phép trống cột ${i + 1}`} className={CHECKBOX} disabled={t.isKey}
                                      checked={!t.isKey && !!t.nullable} onChange={e => setNewCol(i, { nullable: e.target.checked })} />
                                  </td>
                                  <td className={`${TD} py-2 text-center leading-10`}>
                                    <input type="radio" name="new-table-key" aria-label={`Khóa chính cột ${i + 1}`} className={CHECKBOX}
                                      checked={!!t.isKey} onChange={() => { setNewCol(i, { isKey: true, nullable: false }); setErrors(prev => ({ ...prev, columns: '' })); }} />
                                  </td>
                                </>
                              ) : (
                                <>
                                  <td className={`${TD} py-2 leading-10 whitespace-nowrap`}>{t.name}</td>
                                  <td className={`${TD} py-2 leading-10 whitespace-nowrap text-[#64748B]`}>{t.type}</td>
                                  <td className={`${TD} py-2 leading-10 text-center`}>{t.isKey ? '–' : t.nullable ? 'Có' : <span className="font-medium text-[#B45309]">Không</span>}</td>
                                  <td className={`${TD} py-2 leading-10 text-center`}>{t.isKey ? <KeyRound className="w-4 h-4 inline text-blue-600" aria-label="Khóa chính" /> : ''}</td>
                                </>
                              )}
                              {t.isKey ? (
                                <>
                                  <td className={`${TD} py-2`}>
                                    <select aria-label="Cách lấy khóa chính" className={INPUT_CLS} value={cfg.targetKey.mode}
                                      onChange={e => update({ targetKey: { mode: e.target.value as 'auto' | 'column', column: '' } })}>
                                      <option value="auto">Tự động</option>
                                      <option value="column">Theo cột</option>
                                    </select>
                                  </td>
                                  <td className={`${TD} py-2`}>
                                    {cfg.targetKey.mode === 'auto' ? (
                                      <input aria-label="Giá trị khóa chính" className={`${INPUT_CLS} ${VIEW_FIELD_CLS}`} disabled value="Hệ thống tự sinh" />
                                    ) : (
                                      <SearchableSelect value={cfg.targetKey.column} onChange={v => update({ targetKey: { mode: 'column', column: v } })}
                                        options={colOptions} ariaLabel="Cột làm khóa chính" placeholder="-- Chọn cột làm khóa chính --" searchPlaceholder="Tìm theo Bảng.Cột" contentClassName={POPOVER_Z} />
                                    )}
                                    {keyWarnings().map(w => <p key={w} className={WARN_TEXT}><AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" /> {w}</p>)}
                                    {errorBox('key')}
                                  </td>
                                </>
                              ) : !t.name ? (
                                <td colSpan={2} className={`${TD} py-2 leading-10 text-[#64748B]`}>Nhập tên cột trước khi ánh xạ</td>
                              ) : (
                                <>
                                  <td className={`${TD} py-2`}>
                                    <select aria-label={`Cách lấy ${t.name}`} className={INPUT_CLS} value={m.mode}
                                      onChange={e => setMap(t.name, { mode: e.target.value as ValueMode, columns: e.target.value === 'fixed' ? [] : m.columns.slice(0, e.target.value === 'column' ? 1 : undefined) })}>
                                      {(Object.keys(VALUE_MODE_LABEL) as ValueMode[]).map(k => <option key={k} value={k}>{VALUE_MODE_LABEL[k]}</option>)}
                                    </select>
                                  </td>
                                  <td className={`${TD} py-2`}>
                                    {m.mode === 'column' && (
                                      <SearchableSelect value={m.columns[0] || ''} onChange={v => setMap(t.name, { columns: v ? [v] : [] })}
                                        options={[{ value: '', label: '-- Không ánh xạ --' }, ...colOptions]} ariaLabel={`Cột nguồn cho ${t.name}`}
                                        placeholder="-- Không ánh xạ --" searchPlaceholder="Tìm theo Bảng.Cột" contentClassName={POPOVER_Z} />
                                    )}
                                    {m.mode === 'priority' && (
                                      <PriorityPicker value={m.columns} options={resultCols} onChange={v => setMap(t.name, { columns: v })} label={`Cột ưu tiên cho ${t.name}`} />
                                    )}
                                    {m.mode === 'fixed' && (
                                      <input aria-label={`Giá trị cố định cho ${t.name}`} className={INPUT_CLS} placeholder="VD: Khách hàng" value={m.value}
                                        onChange={e => setMap(t.name, { value: e.target.value })} />
                                    )}
                                    {optionalOnly && <p className={WARN_TEXT}><AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" /> Cột nguồn có thể trống (bảng nối Left / Full Join): dòng trống sẽ không được ghi.</p>}
                                    {missing && <p className={ERROR_TEXT}>Cột không cho phép trống, vui lòng ánh xạ</p>}
                                  </td>
                                </>
                              )}
                              {tableMode === 'new' && (
                                <td className={`${TD} py-2 text-center`}>
                                  <div className="h-10 inline-flex items-center">
                                    <RowIconAction label="Xóa cột" onClick={() => removeNewCol(i)}><Trash2 className="w-4 h-4" /></RowIconAction>
                                  </div>
                                </td>
                              )}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-3">
                  {tableMode === 'new' ? (
                    <button type="button" className={BTN_OUTLINE_BLUE}
                      onClick={() => update({ newTableColumns: [...(cfg.newTableColumns || []), { name: '', type: 'NVARCHAR2(200)', nullable: true }] })}>
                      <Plus className="w-4 h-4" /> Thêm cột
                    </button>
                  ) : <span />}
                </div>
              </>
            )}

            {/* Khi trùng khóa chính – chỉ khi khóa lấy theo cột */}
            {cfg.targetKey.mode === 'column' && (
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-3">
                <h4 className={SECTION_TITLE + ' !mb-0'}>Khi trùng khóa chính</h4>
                <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                  <div>
                    <label className={LABEL_CLS}>Cách xử lý</label>
                    <select aria-label="Khi trùng khóa chính" className={INPUT_CLS} value={cfg.duplicateRule}
                      onChange={e => update({ duplicateRule: e.target.value as DuplicateRule, sourcePriority: cfg.sourcePriority.length ? cfg.sourcePriority : selectedIds })}>
                      {(Object.keys(DUPLICATE_RULE_LABEL) as DuplicateRule[]).map(k => <option key={k} value={k}>{DUPLICATE_RULE_LABEL[k]}</option>)}
                    </select>
                  </div>
                  {cfg.duplicateRule === 'latest' && (
                    <div>
                      <label className={LABEL_CLS}>Cột căn cứ thời gian <span className={REQUIRED_MARK}>*</span></label>
                      <SearchableSelect value={cfg.duplicateTimeColumn} onChange={v => update({ duplicateTimeColumn: v })}
                        options={resultCols.filter(c => typeFamily(c.type) === 'ngày').map(c => ({ value: c.ref, label: c.label }))}
                        ariaLabel="Cột căn cứ thời gian" placeholder="-- Chọn cột ngày / thời gian --" searchPlaceholder="Tìm theo Bảng.Cột" contentClassName={POPOVER_Z} />
                      {errorBox('dup')}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        </fieldset>

        {/* ⑥ Xem lại & lưu */}
        {step === 6 && (
          <div className="space-y-6">
            <div>
              <h4 className={SECTION_TITLE}>Thông tin chung</h4>
              <div className="grid grid-cols-3 gap-x-6 gap-y-4">
                <KV label="Tên cấu hình">{cfg.name || '-'}</KV>
                <KV label="Mã cấu hình">{cfg.code || '-'}</KV>
                <KV label="Loại nguồn"><Badge label={getSourceGroup(cfg.sources)} /></KV>
                <KV label="CSDL đích">{targetDb?.name || '-'}</KV>
                <KV label="Bảng đích"><span>{(tableMode === 'new' ? newTableName : cfg.targetTable) || '-'}</span>{tableMode === 'new' && ' (tạo mới)'}</KV>
                <KV label="Khóa chính"><span>{keyCol?.name || '-'} = {keyText}</span></KV>
                {cfg.targetKey.mode === 'column' && (
                  <KV label="Khi trùng khóa chính">
                    {DUPLICATE_RULE_LABEL[cfg.duplicateRule]}{cfg.duplicateRule === 'latest' && cfg.duplicateTimeColumn ? ` (${columnLabel(cfg, cfg.duplicateTimeColumn)})` : ''}
                  </KV>
                )}
              </div>
            </div>
            <div>
              <h4 className={SECTION_TITLE}>Kết hợp – {cfg.combineType === 'join' ? 'Join' : unionLabel(cfg.unionAll)}</h4>
              <pre className="p-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[13px] leading-6 text-[#020817] whitespace-pre-wrap break-words font-[inherit]">{sqlLines(cfg).join('\n')}</pre>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className={SECTION_TITLE}>Nguồn dữ liệu ({cfg.sources.length})</h4>
                <div className={TABLE_WRAP_CLS}>
                  <table className="w-full border-collapse collection-table text-[13px]">
                    <thead className={TABLE_HEAD_BG}>
                      <tr className={TABLE_HEAD_ROW_CLS}>
                        <th className={TH}>Bộ dữ liệu</th>
                        <th className={TH}>Khóa nguồn</th>
                        <th className={TH}>Xử lý nguồn</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cfg.sources.map(s => {
                        const c = countRules(s.rules);
                        return (
                          <tr key={s.datasetId} className={ROW}>
                            <td className={`${TD} max-w-[220px]`}><TruncatedText text={findDataset(s.datasetId)?.name || ''} /></td>
                            <td className={`${TD} whitespace-nowrap`}>{sourceKeyOf(s).join(', ') || '-'}</td>
                            <td className={`${TD} whitespace-nowrap`}>{c.clean + c.standardize + c.transform
                              ? `${RULE_GROUP_LABEL.clean} ${c.clean} · ${RULE_GROUP_LABEL.standardize} ${c.standardize} · ${RULE_GROUP_LABEL.transform} ${c.transform}`
                              : <span className="text-[#64748B]">Dùng nguyên trạng</span>}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h4 className={SECTION_TITLE}>Ánh xạ ({targetColumns.filter(t => !t.isKey && mappingFilled(cfg.mappings[t.name])).length}/{targetColumns.filter(t => !t.isKey).length} cột)</h4>
                <div className={`${TABLE_WRAP_CLS} max-h-[260px] overflow-y-auto custom-scrollbar`}>
                  <table className="w-full border-collapse collection-table text-[13px]">
                    <thead className={`${TABLE_HEAD_BG} sticky top-0 z-[1]`}>
                      <tr className={TABLE_HEAD_ROW_CLS}>
                        <th className={TH}>Cột đích</th>
                        <th className={TH}>Cách lấy</th>
                        <th className={TH}>Nguồn</th>
                      </tr>
                    </thead>
                    <tbody>
                      {targetColumns.filter(t => !t.isKey).map(t => (
                        <tr key={t.name} className={ROW}>
                          <td className={`${TD} whitespace-nowrap`}>{t.name}</td>
                          <td className={`${TD} whitespace-nowrap`}>{mappingFilled(cfg.mappings[t.name]) ? VALUE_MODE_LABEL[cfg.mappings[t.name].mode] : '-'}</td>
                          <td className={`${TD} max-w-[260px]`}><TruncatedText text={describeMapping(cfg, cfg.mappings[t.name]) || '-'} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <BaseModal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        title="Thêm bảng dữ liệu nguồn"
        subtitle="Chọn Loại nguồn, CSDL nguồn rồi tick các bảng cần thêm – có thể thêm tiếp từ CSDL khác"
        maxWidth="max-w-[1000px]"
        footer={
          <div className="flex items-center justify-between w-full gap-3">
            <span className={HINT}>Đã chọn <strong className="text-[#020817]">{addChecked.length}</strong> bảng</span>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setAddOpen(false)} className={BTN_OUTLINE}>Đóng</button>
              <button type="button" onClick={addSelected} disabled={!addChecked.length} className={BTN_PRIMARY}>
                <Plus className="w-4 h-4" /> Thêm
              </button>
            </div>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-x-6">
            <div>
              <label className={LABEL_CLS}>Loại nguồn</label>
              <select aria-label="Loại nguồn" className={INPUT_CLS} value={addGroup}
                onChange={e => { const g = e.target.value; setAddGroup(g); setAddChecked([]); if (addDb && !mergeSourceDatasets.some(d => d.sourceDb === addDb && d.group === g)) setAddDb(''); }}>
                <option value="Trong ngành">Trong ngành</option>
                <option value="Ngoài ngành">Ngoài ngành</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>CSDL nguồn <span className={REQUIRED_MARK}>*</span></label>
              <SearchableSelect
                value={addDb}
                onChange={v => { setAddDb(v); setAddChecked([]); setAddKeyword(''); }}
                options={addDbOptions.map(o => ({ value: o, label: o }))}
                ariaLabel="CSDL nguồn"
                placeholder="-- Chọn CSDL nguồn --"
                searchPlaceholder="Tìm CSDL nguồn"
                contentClassName={POPOVER_Z}
              />
            </div>
          </div>
          {!addDb ? (
            <div className="py-10 text-center text-[13px] text-[#64748B] rounded-2xl border border-dashed border-[#CBD5E1]">Chọn CSDL nguồn để xem danh sách bảng dữ liệu</div>
          ) : (
            <>
            <input aria-label="Tìm bảng dữ liệu" className={INPUT_CLS} placeholder="Tìm theo tên bảng dữ liệu, dịch vụ thu thập" value={addKeyword}
              onChange={e => setAddKeyword(e.target.value)} />
            <div className={TABLE_WRAP_CLS}>
              <div className="max-h-[380px] overflow-y-auto custom-scrollbar">
                <table className="w-full border-collapse collection-table text-[13px]">
                  <thead className={`${TABLE_HEAD_BG} sticky top-0 z-[1]`}>
                    <tr className={TABLE_HEAD_ROW_CLS}>
                      <th className={`${TH} w-12 !text-center`}>Chọn</th>
                      <th className={TH}>Tên bảng dữ liệu</th>
                      <th className={`${TH} min-w-[240px]`}>Dịch vụ thu thập</th>
                      <th className={TH}>Thu thập gần nhất</th>
                      <th className={TH}>Trạng thái dữ liệu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {addTables.length === 0 && <tr><td colSpan={5} className="py-8 text-center text-[13px] text-[#64748B]">{addKeyword.trim() ? 'Không tìm thấy bảng phù hợp' : 'Không có bảng dữ liệu'}</td></tr>}
                    {addTables.map(d => {
                      const added = selectedIds.includes(d.id);
                      const noKey = !d.keyFields?.length;
                      const checked = added || addChecked.includes(d.id);
                      return (
                        <tr key={d.id} className={ROW}>
                          <td className={`${TD} text-center`}>
                            <input type="checkbox" aria-label={`Chọn ${d.name}`} className={CHECKBOX} checked={checked} disabled={added || noKey}
                              onChange={() => setAddChecked(prev => (prev.includes(d.id) ? prev.filter(x => x !== d.id) : [...prev, d.id]))} />
                          </td>
                          <td className={`${TD} max-w-[240px] leading-[18px]`}>
                            <TruncatedText text={d.name} />
                            {added && <span className="text-[12px] text-[#16A34A]">Đã thêm</span>}
                            {!added && noKey && (
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <span className="flex items-center gap-1 text-[12px] text-[#D97706] whitespace-nowrap w-fit">
                                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> Chưa có khóa nguồn
                                  </span>
                                </TooltipTrigger>
                                <TooltipContent side="top" sideOffset={4} className={TOOLTIP_CLS}>Bộ dữ liệu chưa có khóa chính – khai báo khóa ở Thiết lập thu thập trước khi dùng để hợp nhất</TooltipContent>
                              </Tooltip>
                            )}
                          </td>
                          <td className={`${TD} max-w-[320px]`}><TruncatedText text={d.serviceName} /></td>
                          <td className={`${TD} whitespace-nowrap`}>{d.processedAt || <span className="text-[#64748B]">Chưa có dữ liệu thu thập</span>}</td>
                          <td className={TD}><Badge label={COLLECT_DATA_STATUS_LABEL[d.dataStatus]} /></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            </>
          )}
        </div>
      </BaseModal>
      {pending && (
        <ConfirmModal
          isOpen
          onClose={() => setPending(null)}
          onConfirm={pending.onConfirm}
          type="warning"
          title={pending.title}
          subtitle="Thao tác này sẽ xóa dữ liệu đã nhập"
          message={pending.message}
          confirmText={pending.confirmText}
        />
      )}
    </BaseModal>
  );
}
