import { useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { Search, Filter, X, Plus, Eye, Play, Eraser, Clock, MoreVertical, SquarePen, Trash2, Layers, Activity, FileText, Power, PowerOff } from 'lucide-react';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent } from '../../../ui/dropdown-menu';
import { Tooltip, TooltipTrigger, TooltipContent } from '../../../ui/tooltip';
import { ConfirmModal } from '../../../common/ConfirmModal';
import {
  Badge, TruncatedText, BTN_PRIMARY, ROW_ICON_BTN, MenuAction, RowIconAction, TOOLTIP_CLS, INPUT_CLS, SEARCH_INPUT_CLS, SEARCH_BTN_CLS,
  filterBtnClass, FILTER_GRID_CLS, FILTER_LABEL, TABLE_HEAD_BG, TABLE_HEAD_ROW_CLS, TABLE_WRAP_CLS, Pagination, normalizeSearch, formatDateVN,
} from '../../collection/collectionUi';
import { initialTargetDatabases } from '../mockTargetDatabases';
import {
  MergeConfig, MergeRunLog, initialMergeConfigs, mergeRunLogs, findDataset, hasMergeData as hasData, mergeActionReasons,
  MERGE_STATUS_LABEL, MERGE_STATUS_VARIANT, COLLECT_DATA_STATUS_LABEL, type CollectDataStatus,
} from './mockDataMerge';
import { DataMergeWizard } from './DataMergeWizard';
import { DataMergeDetail } from './DataMergeDetail';
// Dùng lại popup lập lịch của màn Xử lý dữ liệu (không sửa file cũ)
import { ScheduleManagementModal } from '../ScheduleManagementModal';

const sourceLabel = (datasetId: string) => {
  const ds = findDataset(datasetId);
  return ds ? `${ds.sourceDb} - ${ds.name}` : datasetId;
};
const sourcesText = (c: MergeConfig) => c.sources.map(x => sourceLabel(x.datasetId)).join('; ');

const TH = 'px-3 py-[13px] leading-4 text-left font-bold text-black whitespace-nowrap text-[13px]';
const TD = 'px-3 py-1 text-left text-black text-[13px]';
const STICKY_SHADOW = 'shadow-[-6px_0_6px_-6px_rgba(15,23,42,0.18)]';

const fmt = (n: number) => n.toLocaleString('vi-VN');

const StatCard = ({ icon, tone, label, value }: { icon: ReactNode; tone: string; label: string; value: number }) => (
  <div className="bg-white rounded-2xl border border-[#E2E8F0] p-4">
    <div className="flex items-center gap-3">
      <div className={`p-2 rounded-lg ${tone}`}>{icon}</div>
      <div>
        <div className="text-[16px] text-[#64748B]">{label}</div>
        <div className="text-[16px] font-semibold text-[#0F172A]">{value}</div>
      </div>
    </div>
  </div>
);

export function DataMergePage() {
  const [configs, setConfigs] = useState<MergeConfig[]>(initialMergeConfigs);
  const [runs, setRuns] = useState<MergeRunLog[]>(mergeRunLogs);
  const [viewingId, setViewingId] = useState<string | null>(null);

  // Tìm kiếm: chỉ áp dụng khi bấm Tìm kiếm / Enter (mục 5.19)
  const [keyword, setKeyword] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [draftFilters, setDraftFilters] = useState({ db: 'all', status: 'all', dataStatus: 'all' });
  const [applied, setApplied] = useState({ keyword: '', db: 'all', status: 'all', dataStatus: 'all' });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Wizard & popup
  const [wizardOpen, setWizardOpen] = useState(false);
  const [editing, setEditing] = useState<MergeConfig | null>(null);
  const [scheduling, setScheduling] = useState<MergeConfig | null>(null);
  const [confirm, setConfirm] = useState<{ kind: 'delete' | 'run' | 'clearData' | 'toggle'; config: MergeConfig } | null>(null);

  const runSearch = () => { setApplied({ keyword, ...draftFilters }); setPage(1); };

  const filtered = configs.filter(c => {
    const q = normalizeSearch(applied.keyword);
    const db = initialTargetDatabases.find(d => d.id === c.targetDbId);
    return (!q || normalizeSearch(`${c.name} ${c.code} ${c.targetTable} ${db?.name || ''}`).includes(q))
      && (applied.db === 'all' || c.targetDbId === applied.db)
      && (applied.status === 'all' || c.status === applied.status)
      && (applied.dataStatus === 'all' || c.dataStatus === applied.dataStatus);
  });
  const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize);

  const stats = {
    total: configs.length,
    active: configs.filter(c => c.status === 'active').length,
    inactive: configs.filter(c => c.status === 'inactive').length,
    draft: configs.filter(c => c.status === 'draft').length,
  };

  const openCreate = () => { setEditing(null); setWizardOpen(true); };
  // Có dữ liệu vẫn mở wizard nhưng khóa các bước Chọn nguồn / Kết hợp / Bảng đích & ánh xạ (wizard tự khóa)
  const openEdit = (c: MergeConfig) => { setEditing(c); setWizardOpen(true); };

  const handleSave = (cfg: MergeConfig, activate: boolean) => {
    const status = activate ? 'active' : (cfg.id ? cfg.status : 'draft');
    if (cfg.id) {
      setConfigs(prev => prev.map(c => c.id === cfg.id ? { ...cfg, status } : c));
      toast.success(activate ? 'Cập nhật và kích hoạt cấu hình hợp nhất thành công' : 'Lưu cấu hình hợp nhất thành công');
    } else {
      const created: MergeConfig = { ...cfg, id: `mc-${Date.now()}`, status, createdAt: formatDateVN(new Date(), true) };
      setConfigs(prev => [created, ...prev]);
      toast.success(activate ? 'Thêm mới và kích hoạt cấu hình hợp nhất thành công' : 'Lưu nháp cấu hình hợp nhất thành công');
    }
    setWizardOpen(false);
  };

  const runNow = (c: MergeConfig) => {
    const now = formatDateVN(new Date(), true);
    const first = !hasData(c);
    // Chưa có dữ liệu → chạy toàn bộ; đã có → cập nhật tăng dần theo thay đổi của nguồn
    // Số dòng mẫu: Union thì cộng mọi nguồn, Join thì theo bảng chính
    const loaded = c.combineType === 'union'
      ? c.sources.reduce((t, s) => t + (findDataset(s.datasetId)?.records || 0), 0)
      : findDataset(c.baseTable || c.sources[0]?.datasetId || '')?.records || 0;
    const log: MergeRunLog = {
      id: Date.now().toString().slice(-4), configId: c.id, activity: 'convert', createdAt: now, startedAt: now, endedAt: now, duration: '—', result: 'success',
      perSource: c.sources.map(s => ({ datasetId: s.datasetId, collected: findDataset(s.datasetId)?.records || 0, processed: findDataset(s.datasetId)?.records || 0 })), merged: loaded, createdBy: 'Nguyễn Văn A',
    };
    setRuns(prev => [log, ...prev]);
    // Trạng thái dữ liệu: Đang xử lý → Cập nhật thành công (mô phỏng)
    setConfigs(prev => prev.map(x => x.id === c.id ? { ...x, dataStatus: 'PROCESSING', dataCount: first ? loaded : x.dataCount, lastRun: { at: now, result: 'success' } } : x));
    setTimeout(() => setConfigs(prev => prev.map(x => x.id === c.id && x.dataStatus === 'PROCESSING' ? { ...x, dataStatus: 'DATA_UPDATED' } : x)), 3000);
    toast.success(`Đã khởi tạo yêu cầu thực thi: ${c.name}`);
  };

  const onConfirm = () => {
    if (!confirm) return;
    const { kind, config } = confirm;
    if (kind === 'delete') {
      setConfigs(prev => prev.filter(c => c.id !== config.id));
      if (viewingId === config.id) setViewingId(null);
      toast.success('Xóa cấu hình hợp nhất thành công');
    }
    if (kind === 'run') runNow(config);
    if (kind === 'toggle') {
      const next = config.status === 'active' ? 'inactive' : 'active';
      setConfigs(prev => prev.map(c => c.id === config.id ? { ...c, status: next } : c));
      toast.success(next === 'active' ? `Đã chuyển cấu hình ${config.code} sang Hoạt động` : `Đã ngưng hoạt động cấu hình ${config.code}`);
    }
    if (kind === 'clearData') {
      const now = formatDateVN(new Date(), true);
      setRuns(prev => [{
        id: Date.now().toString().slice(-4), configId: config.id, activity: 'clear', createdAt: now, startedAt: now, endedAt: now, duration: '—', result: 'success',
        perSource: [], clearedRecords: config.dataCount, createdBy: 'Nguyễn Văn A',
      }, ...prev]);
      setConfigs(prev => prev.map(c => c.id === config.id ? { ...c, dataCount: 0, dataStatus: 'EMPTY' } : c));
      toast.success(`Xóa dữ liệu bảng ${config.targetTable} của cấu hình ${config.code} thành công`);
    }
  };

  const confirmText = confirm && {
    delete: {
      type: 'delete' as const, title: 'Xác nhận xóa', subtitle: 'Hành động này không thể hoàn tác.', confirmText: 'Xóa',
      message: <>Bạn có chắc chắn muốn xóa cấu hình hợp nhất <b>"{confirm.config.name}"</b>?</>,
    },
    run: {
      type: 'info' as const, title: 'Xác nhận thực thi',
      subtitle: hasData(confirm.config) ? 'Bảng đích đã có dữ liệu: hệ thống chạy tăng dần theo thay đổi của các nguồn.' : 'Lần chạy đầu: hợp nhất toàn bộ dữ liệu các nguồn.',
      confirmText: 'Thực thi',
      message: <>Thực thi cấu hình hợp nhất <b>"{confirm.config.name}"</b> vào bảng <b>{confirm.config.targetTable}</b> ngay bây giờ?</>,
    },
    toggle: confirm.config.status === 'active' ? {
      type: 'warning' as const, title: 'Xác nhận ngưng hoạt động', subtitle: 'Cấu hình ngưng hoạt động sẽ không thực thi được và lịch biểu không chạy.', confirmText: 'Ngưng hoạt động',
      message: <>Ngưng hoạt động cấu hình hợp nhất <b>"{confirm.config.name}"</b>?</>,
    } : {
      type: 'info' as const, title: 'Xác nhận hoạt động', subtitle: 'Cấu hình hoạt động trở lại: thực thi và lịch biểu chạy bình thường.', confirmText: 'Hoạt động',
      message: <>Chuyển cấu hình hợp nhất <b>"{confirm.config.name}"</b> sang Hoạt động?</>,
    },
    clearData: {
      type: 'delete' as const, title: 'Xác nhận xóa dữ liệu', subtitle: 'Hành động này không thể hoàn tác.', confirmText: 'Xóa dữ liệu',
      message: <>Bạn có chắc chắn muốn xóa <b>{fmt(confirm.config.dataCount)}</b> bản ghi mà cấu hình <b>"{confirm.config.name}"</b> đã ghi vào bảng <b>{confirm.config.targetTable}</b>? Xóa xong có thể Thực thi lại hoặc chỉnh sửa toàn bộ cấu hình.</>,
    },
  }[confirm.kind];

  const viewing = configs.find(c => c.id === viewingId);

  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: '13px' }}>
      {viewing ? (
        <DataMergeDetail
          config={viewing}
          runs={runs.filter(r => r.configId === viewing.id)}
          onBack={() => setViewingId(null)}
          onEdit={() => openEdit(viewing)}
          onRun={() => setConfirm({ kind: 'run', config: viewing })}
          onClearData={() => setConfirm({ kind: 'clearData', config: viewing })}
          onSchedule={() => setScheduling(viewing)}
        />
      ) : (
        <div className="space-y-4">
          {/* Thẻ thống kê (mục 5.6.1) */}
          <div className="grid grid-cols-4 gap-4">
            <StatCard icon={<Layers className="w-5 h-5 text-blue-600" />} tone="bg-blue-50" label="Tổng số cấu hình hợp nhất" value={stats.total} />
            <StatCard icon={<Activity className="w-5 h-5 text-green-600" />} tone="bg-green-50" label="Đang hoạt động" value={stats.active} />
            <StatCard icon={<PowerOff className="w-5 h-5 text-slate-600" />} tone="bg-slate-100" label="Ngưng hoạt động" value={stats.inactive} />
            <StatCard icon={<FileText className="w-5 h-5 text-yellow-600" />} tone="bg-yellow-50" label="Bản nháp" value={stats.draft} />
          </div>

          {/* Thanh tìm kiếm & bộ lọc (mục 5.19) */}
          <div className="-mx-0.5 px-0.5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 flex items-center gap-1.5">
                <input
                  aria-label="Tìm kiếm cấu hình hợp nhất"
                  type="text"
                  placeholder="Tìm kiếm theo tên cấu hình, mã cấu hình, bảng đích"
                  className={SEARCH_INPUT_CLS}
                  value={keyword}
                  onChange={e => setKeyword(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') runSearch(); }}
                />
                <button type="button" aria-label="Tìm kiếm" onClick={runSearch} className={SEARCH_BTN_CLS}>
                  <Search className="w-5 h-5" />
                </button>
                <button type="button" aria-label="Bộ lọc" aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)} className={filterBtnClass(showFilters)}>
                  {showFilters ? <X className="w-5 h-5" /> : <Filter className="w-5 h-5" />}
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={openCreate} className={BTN_PRIMARY}>
                  <Plus className="w-4 h-4" />
                  Thêm mới
                </button>
              </div>
            </div>

            {showFilters && (
              <div className={`${FILTER_GRID_CLS} animate-in slide-in-from-top-2 duration-200`}>
                <div>
                  <label className={FILTER_LABEL}>CSDL đích</label>
                  <select aria-label="CSDL đích" className={INPUT_CLS} value={draftFilters.db} onChange={e => setDraftFilters({ ...draftFilters, db: e.target.value })}>
                    <option value="all">Tất cả CSDL đích</option>
                    {initialTargetDatabases.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className={FILTER_LABEL}>Trạng thái dịch vụ</label>
                  <select aria-label="Trạng thái dịch vụ" className={INPUT_CLS} value={draftFilters.status} onChange={e => setDraftFilters({ ...draftFilters, status: e.target.value })}>
                    <option value="all">Tất cả trạng thái dịch vụ</option>
                    {Object.entries(MERGE_STATUS_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label className={FILTER_LABEL}>Trạng thái dữ liệu</label>
                  <select aria-label="Trạng thái dữ liệu" className={INPUT_CLS} value={draftFilters.dataStatus} onChange={e => setDraftFilters({ ...draftFilters, dataStatus: e.target.value })}>
                    <option value="all">Tất cả trạng thái dữ liệu</option>
                    {(Object.entries(COLLECT_DATA_STATUS_LABEL) as [CollectDataStatus, string][]).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Bảng danh sách (mục 5.3) */}
          <div className={TABLE_WRAP_CLS}>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse collection-table text-[13px]">
                <thead className={`${TABLE_HEAD_BG} sticky top-0 z-[1]`}>
                  <tr className={TABLE_HEAD_ROW_CLS}>
                    <th className={`${TH} !text-center w-12`}>STT</th>
                    <th className={`${TH} w-[19%] min-w-[170px]`}>Tên / Mã cấu hình</th>
                    <th className={`${TH} w-[21%] min-w-[200px]`}>Nguồn hình thành dữ liệu</th>
                    <th className={TH}>CSDL / Bảng đích</th>
                    <th className={TH}>Người tạo / Ngày tạo</th>
                    <th className={TH}>Trạng thái dịch vụ</th>
                    <th className={TH}>Trạng thái dữ liệu</th>
                    <th className={`${TH} !text-center sticky right-0 ${TABLE_HEAD_BG} ${STICKY_SHADOW}`}>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {pageItems.length === 0 && (
                    <tr>
                      <td colSpan={8} className="py-10 text-center">
                        <div className="flex flex-col items-center gap-2 text-[#64748B]">
                          <Layers className="w-8 h-8 text-[#94A3B8]" />
                          <span className="text-[13px]">Không có cấu hình hợp nhất phù hợp</span>
                        </div>
                      </td>
                    </tr>
                  )}
                  {pageItems.map((c, idx) => {
                    const db = initialTargetDatabases.find(d => d.id === c.targetDbId);
                    const reasons = mergeActionReasons(c);
                    return (
                      <tr key={c.id} className="group h-12 bg-white border-b border-[#E0E0E0] hover:bg-[#F8FAFC] transition-colors">
                        <td className={`${TD} text-center whitespace-nowrap`}>{(page - 1) * pageSize + idx + 1}</td>
                        <td className={`${TD} leading-[18px]`}>
                          {/* w-0 + min-w-full: nội dung lấp đầy bề rộng cột, chữ dài thì rút gọn */}
                          <div className="w-0 min-w-full">
                            <TruncatedText text={c.name} extra={c.description} />
                            <TruncatedText text={c.code} className="text-[#64748B]" />
                          </div>
                        </td>
                        <td className={`${TD} leading-[18px]`}>
                          {/* Nguồn hình thành: "CSDL nguồn - Bảng dữ liệu", cách nhau bởi dấu ; */}
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="w-0 min-w-full line-clamp-2 cursor-default">{sourcesText(c)}</div>
                            </TooltipTrigger>
                            <TooltipContent side="top" align="start" sideOffset={4} className={TOOLTIP_CLS}>
                              {c.sources.map(s => <div key={s.datasetId}>{sourceLabel(s.datasetId)}</div>)}
                            </TooltipContent>
                          </Tooltip>
                        </td>
                        <td className={`${TD} max-w-[240px] leading-[18px]`}>
                          <TruncatedText text={db?.name || '-'} />
                          <TruncatedText text={c.targetTable || '-'} className="text-[#64748B]" />
                        </td>
                        <td className={`${TD} whitespace-nowrap leading-[18px]`}>
                          <div>{c.createdBy}</div>
                          <div className="text-[#64748B]">{c.createdAt}</div>
                        </td>
                        <td className={`${TD} whitespace-nowrap`}><Badge label={MERGE_STATUS_LABEL[c.status]} variant={MERGE_STATUS_VARIANT[c.status]} /></td>
                        <td className={`${TD} whitespace-nowrap`}><Badge label={COLLECT_DATA_STATUS_LABEL[c.dataStatus]} /></td>
                        <td className={`px-3 py-1 text-center sticky right-0 bg-white group-hover:bg-[#F8FAFC] transition-colors ${STICKY_SHADOW}`}>
                          {/* 5 thao tác → 2 nút icon + menu ⋯ (mục 5.3.2) */}
                          <div className="inline-flex items-center justify-center gap-1">
                            <RowIconAction label="Xem chi tiết" onClick={() => setViewingId(c.id)}>
                              <Eye className="w-4 h-4" />
                            </RowIconAction>
                            <RowIconAction label="Thực thi" disabledReason={reasons.run} onClick={() => setConfirm({ kind: 'run', config: c })}>
                              <Play className="w-4 h-4" />
                            </RowIconAction>
                            <DropdownMenu>
                              <Tooltip>
                                <TooltipTrigger asChild onFocus={(e: { preventDefault: () => void }) => e.preventDefault()}>
                                  <span className="inline-flex">
                                    <DropdownMenuTrigger asChild>
                                      <button type="button" aria-label="Thao tác khác" className={ROW_ICON_BTN}>
                                        <MoreVertical className="w-4 h-4" />
                                      </button>
                                    </DropdownMenuTrigger>
                                  </span>
                                </TooltipTrigger>
                                <TooltipContent side="top" sideOffset={4} className={TOOLTIP_CLS}>Thao tác khác</TooltipContent>
                              </Tooltip>
                              <DropdownMenuContent align="end" className="w-56 rounded-lg border border-[#E2E8F0] bg-white shadow-lg p-1">
                                <MenuAction icon={<SquarePen className="w-4 h-4" />} label="Chỉnh sửa" onSelect={() => openEdit(c)} />
                                <MenuAction icon={<Clock className="w-4 h-4" />} label="Thêm lịch biểu" reason={reasons.schedule} onSelect={() => setScheduling(c)} />
                                {c.status === 'active'
                                  ? <MenuAction icon={<PowerOff className="w-4 h-4" />} label="Ngưng hoạt động" reason={reasons.toggle} onSelect={() => setConfirm({ kind: 'toggle', config: c })} />
                                  : <MenuAction icon={<Power className="w-4 h-4" />} label="Hoạt động" reason={reasons.toggle} onSelect={() => setConfirm({ kind: 'toggle', config: c })} />}
                                <MenuAction icon={<Eraser className="w-4 h-4" />} label="Xóa dữ liệu" reason={reasons.clear} onSelect={() => setConfirm({ kind: 'clearData', config: c })} />
                                <MenuAction icon={<Trash2 className="w-4 h-4" />} label="Xóa cấu hình" danger reason={reasons.remove} onSelect={() => setConfirm({ kind: 'delete', config: c })} />
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <Pagination
              className="border-t border-[#E2E8F0]"
              currentPage={page}
              totalItems={filtered.length}
              pageSize={pageSize}
              onPageChange={setPage}
              onPageSizeChange={setPageSize}
            />
          </div>
        </div>
      )}

      <ScheduleManagementModal
        isOpen={!!scheduling}
        onClose={() => setScheduling(null)}
        systemName={`Hợp nhất dữ liệu · ${scheduling?.code || ''}`}
        datasetName={scheduling?.name || ''}
      />

      <DataMergeWizard isOpen={wizardOpen} onClose={() => setWizardOpen(false)} initial={editing} onSave={handleSave} />

      {confirm && confirmText && (
        <ConfirmModal
          isOpen
          onClose={() => setConfirm(null)}
          onConfirm={onConfirm}
          type={confirmText.type}
          title={confirmText.title}
          subtitle={confirmText.subtitle}
          message={confirmText.message}
          confirmText={confirmText.confirmText}
        />
      )}
    </div>
  );
}

export default DataMergePage;
