import * as React from 'react';
import { useState } from 'react';
import { Search, ChevronDown, ChevronUp, AlertTriangle, AlertCircle, CheckCircle, Send, Download, Eye, Lock, EyeOff, SquarePen, X, Network, Plus, Trash2, ArrowLeftRight, Database, Clock, Check, Play, RefreshCw, ArrowUpRight, Eraser, ListChecks, Shuffle, Activity } from 'lucide-react';

import { DataMappingModal } from './DataMappingModal';
import { SelectTargetDatabaseModal } from './SelectTargetDatabaseModal';
import { TargetDatabaseConfigModal } from './TargetDatabaseConfigModal';
import { ScheduleManagementModal } from './ScheduleManagementModal';
import { TargetDatabase, initialTargetDatabases } from './mockTargetDatabases';
import { ProcessedDataTab } from './ProcessedDataTab';
import { toast } from 'sonner';
import { ConfirmModal } from '../../common/ConfirmModal';
import {
  type ProcessingTarget, type RunAction, TargetsPanel, TargetFilterModal, RunTargetsModal, seedTargets, RUN_LABEL
} from './ProcessingTargets';
import { StatusTag } from '../../common/StatusTag';
import { BaseModal } from '../../common/BaseModal';
import { Portal } from '../../common/Portal';
import { InnerSidebar } from '../collection/InnerSidebar';
import { BTN_OUTLINE, BTN_OUTLINE_BLUE, BTN_PRIMARY, BTN_FOCUS, INPUT_CLS, VIEW_FIELD_CLS, LABEL_CLS, FIELD_LABEL, RowIconAction } from '../collection/collectionUi';

export interface ProcessingDatasetItem {
  id: string;
  name: string;
  code?: string;
}

export interface GenericProcessingPageProps {
  systemName: string;
  datasets: ProcessingDatasetItem[];
}

// Khối quy tắc thu gọn/mở rộng (compomennt.md 5.6): thẻ bo 16px viền #E2E8F0, tiêu đề 14px/600.
// Khai báo ngoài component để không bị tạo lại mỗi lần render (tránh mất focus ô nhập khi gõ).
function RuleAccordion({ id, title, children, expanded, onToggle }: { id: string, title: string, children?: React.ReactNode, expanded: boolean, onToggle: (id: string) => void }) {
  return (
    <div className="mb-4 w-full rounded-2xl border border-[#E2E8F0] bg-white">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => onToggle(id)}
        className={`w-full flex items-center justify-between gap-4 p-4 text-left rounded-2xl hover:bg-[#F8FAFC] transition-colors ${BTN_FOCUS}`}
      >
        <h4 className="text-[14px] font-semibold text-[#020817]">{title}</h4>
        {expanded ? (
          <ChevronUp className="w-5 h-5 shrink-0 text-[#475569]" />
        ) : (
          <ChevronDown className="w-5 h-5 shrink-0 text-[#475569]" />
        )}
      </button>
      {expanded && children && (
        <div className="p-4 border-t border-[#E2E8F0]">
          {children}
        </div>
      )}
    </div>
  );
}

// Ô một quy tắc: nền #F8FAFC bo 12px; đang soạn viền xanh nhạt, đã lưu viền #E2E8F0
const ruleRowCls = (saved: boolean) => `rounded-xl border bg-[#F8FAFC] ${saved ? 'border-[#E2E8F0]' : 'border-[#BFDBFE]'}`;
// Ô nhập trong quy tắc: chuẩn 40px (mục 5.2); quy tắc đã lưu bị khóa — giá trị chữ đen trên nền #F0F0F0 (VIEW_FIELD_CLS)
const ruleFieldCls = (saved: boolean) => `${INPUT_CLS} ${saved ? VIEW_FIELD_CLS : ''}`;

export function GenericProcessingPage({ systemName, datasets }: GenericProcessingPageProps) {
  const isOnlyTransform = ['Danh mục', 'BHXH và Giảm nghèo', 'Người có công', 'Trẻ em'].includes(systemName);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchDatasetQuery, setSearchDatasetQuery] = useState('');
  const [activeServiceId, setActiveServiceId] = useState(datasets[0]?.id || '');
  const [activeTab, setActiveTab] = useState('mapping');
  const [isSendPopupOpen, setIsSendPopupOpen] = useState(false);
  const [isEditClassifyModalOpen, setIsEditClassifyModalOpen] = useState(false);
  const [isDeleteDataModalOpen, setIsDeleteDataModalOpen] = useState(false);
  const [isEditMappingCheckModalOpen, setIsEditMappingCheckModalOpen] = useState(false);
  const [isUpdateSuccessModalOpen, setIsUpdateSuccessModalOpen] = useState(false);
  const [isSaveSuccessModalOpen, setIsSaveSuccessModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastConfig, setToastConfig] = useState({ title: '', message: '' });

  const triggerToast = (title: string, message: string) => {
    setToastConfig({ title, message });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Mapping Flow States
  const [isSelectDBModalOpen, setIsSelectDBModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isTargetConfigModalOpen, setIsTargetConfigModalOpen] = useState(false);
  const [isMappingModalOpen, setIsMappingModalOpen] = useState(false);
  const [isHistoryDetailModalOpen, setIsHistoryDetailModalOpen] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState<any>(null);
  const [selectedTargetDB, setSelectedTargetDB] = useState<TargetDatabase | null>(null);
  // CSDL làm sạch hiển thị ở đầu trang: CSDL đích đã chọn khi cấu hình ánh xạ, mặc định CSDL đích đầu tiên (mock)
  const cleanTargetDB = selectedTargetDB ?? initialTargetDatabases[0];
  const [targetConfigData, setTargetConfigData] = useState<any>(null);
  const [formatRules, setFormatRules] = useState<{ id: number, field: string, rule: string, action: string, replacementValue: string, isSaved: boolean }[]>([]);
  const [validityRules, setValidityRules] = useState<{
    id: number,
    field: string,
    rule: string,
    value: string,
    conditions: { id: string; field: string; operator: string; value: string }[],
    action: string,
    replacementValue: string,
    isSaved: boolean
  }[]>([]);

  const handleAddRule = () => {
    setFormatRules(prev => [...prev, { id: Date.now(), field: '', rule: '', action: '', replacementValue: '', isSaved: false }]);
  };

  const handleUpdateRule = (id: number, field: string, value: string) => {
    setFormatRules(prev => prev.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const handleSaveRules = () => {
    setFormatRules(prev => prev.map(r => ({ ...r, isSaved: true })));
  };

  const handleEditRule = (id: number) => {
    setFormatRules(prev => prev.map(r => r.id === id ? { ...r, isSaved: false } : r));
  };

  // Validity Rules Handlers
  const handleAddValidityRule = () => {
    setValidityRules(prev => [...prev, {
      id: Date.now(),
      field: '',
      rule: '',
      value: '',
      conditions: [{ id: `cond-${Date.now()}`, field: '', operator: '=', value: '' }],
      action: '',
      replacementValue: '',
      isSaved: false
    }]);
  };

  const handleUpdateValidityRule = (id: number, field: string, value: any) => {
    setValidityRules(prev => prev.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const handleAddValidityCondition = (ruleId: number) => {
    setValidityRules(prev => prev.map(r => r.id === ruleId ? {
      ...r,
      conditions: [...r.conditions, { id: `cond-${Date.now()}`, field: '', operator: '=', value: '' }]
    } : r));
  };

  const handleUpdateValidityCondition = (ruleId: number, condId: string, field: string, value: string) => {
    setValidityRules(prev => prev.map(r => r.id === ruleId ? {
      ...r,
      conditions: r.conditions.map(c => c.id === condId ? { ...c, [field]: value } : c)
    } : r));
  };

  const handleRemoveValidityCondition = (ruleId: number, condId: string) => {
    setValidityRules(prev => prev.map(r => r.id === ruleId ? {
      ...r,
      conditions: r.conditions.filter(c => c.id !== condId)
    } : r));
  };

  const handleSaveValidityRules = () => {
    setValidityRules(prev => prev.map(r => ({ ...r, isSaved: true })));
  };

  const handleEditValidityRule = (id: number) => {
    setValidityRules(prev => prev.map(r => r.id === id ? { ...r, isSaved: false } : r));
  };

  // Missing Value Rules Handlers
  const [missingValueRules, setMissingValueRules] = useState<{ id: number, field: string, type: string, sourceValue: string, value: string, isSaved: boolean }[]>([]);

  const handleAddMissingValueRule = () => {
    setMissingValueRules(prev => [...prev, { id: Date.now(), field: '', type: '', sourceValue: '', value: '', isSaved: false }]);
  };

  const handleUpdateMissingValueRule = (id: number, field: string, value: string) => {
    setMissingValueRules(prev => prev.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const handleSaveMissingValueRules = () => {
    setMissingValueRules(prev => prev.map(r => ({ ...r, isSaved: true })));
  };

  const handleEditMissingValueRule = (id: number) => {
    setMissingValueRules(prev => prev.map(r => r.id === id ? { ...r, isSaved: false } : r));
  };

  // Transform Rules Handlers
  const [transformRules, setTransformRules] = useState<{ id: number, field: string, type: string, info: string, value: string, isSaved: boolean }[]>([]);

  const handleAddTransformRule = () => {
    setTransformRules(prev => [...prev, { id: Date.now(), field: '', type: '', info: '', value: '', isSaved: false }]);
  };

  const handleUpdateTransformRule = (id: number, field: string, value: string) => {
    setTransformRules(prev => prev.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const handleSaveTransformRules = () => {
    setTransformRules(prev => prev.map(r => ({ ...r, isSaved: true })));
  };

  const handleEditTransformRule = (id: number) => {
    setTransformRules(prev => prev.map(r => r.id === id ? { ...r, isSaved: false } : r));
  };

  // Reference Rules Handlers
  const [referenceRules, setReferenceRules] = useState<{ id: number, field: string, csdl: string, refTable: string, refField: string, action: string, defaultValue: string, isSaved: boolean }[]>([]);

  // Danh sách CSDL tham chiếu & bảng tham chiếu load theo CSDL đã chọn
  const REFERENCE_CSDL_OPTIONS = [
    { value: 'dm_dung_chung', label: 'Danh mục dùng chung' },
    { value: 'ho_tich', label: 'CSDL Hộ tịch điện tử' },
    { value: 'dan_cu', label: 'CSDL Quốc gia về dân cư' },
  ];
  const REFERENCE_TABLES_BY_CSDL: Record<string, { value: string, label: string }[]> = {
    dm_dung_chung: [
      { value: 'dm_tinh_thanh', label: 'Danh mục Tỉnh/Thành' },
      { value: 'dm_quan_huyen', label: 'Danh mục Quận/Huyện' },
      { value: 'dm_phuong_xa', label: 'Danh mục Phường/Xã' },
      { value: 'dm_dan_toc', label: 'Danh mục Dân tộc' },
      { value: 'dm_quoc_tich', label: 'Danh mục Quốc tịch' },
    ],
    ho_tich: [
      { value: 'ht_khai_sinh', label: 'Đăng ký khai sinh' },
      { value: 'ht_khai_tu', label: 'Đăng ký khai tử' },
      { value: 'ht_ket_hon', label: 'Đăng ký kết hôn' },
    ],
    dan_cu: [
      { value: 'dc_cong_dan', label: 'Thông tin công dân' },
      { value: 'dc_ho_khau', label: 'Hộ khẩu' },
    ],
  };

  const handleAddReferenceRule = () => {
    setReferenceRules(prev => [...prev, { id: Date.now(), field: '', csdl: '', refTable: '', refField: '', action: '', defaultValue: '', isSaved: false }]);
  };

  const handleUpdateReferenceRule = (id: number, field: string, value: string) => {
    setReferenceRules(prev => prev.map(r => {
      if (r.id !== id) return r;
      const next = { ...r, [field]: value };
      // CSDL đổi -> reset bảng & trường tham chiếu; bảng đổi -> reset trường tham chiếu
      if (field === 'csdl') { next.refTable = ''; next.refField = ''; }
      if (field === 'refTable') { next.refField = ''; }
      return next;
    }));
  };

  const handleSaveReferenceRules = () => {
    setReferenceRules(prev => prev.map(r => ({ ...r, isSaved: true })));
  };

  const handleEditReferenceRule = (id: number) => {
    setReferenceRules(prev => prev.map(r => r.id === id ? { ...r, isSaved: false } : r));
  };

  // Mapping Value Rules Handlers (std-4: ánh xạ giá trị từ CSDL tham chiếu)
  const [mappingValueRules, setMappingValueRules] = useState<{ id: number, field: string, mapField: string, csdl: string, refTable: string, refField: string, valueField: string, isSaved: boolean }[]>([]);

  const handleAddMappingValueRule = () => {
    setMappingValueRules(prev => [...prev, { id: Date.now(), field: '', mapField: '', csdl: '', refTable: '', refField: '', valueField: '', isSaved: false }]);
  };

  const handleUpdateMappingValueRule = (id: number, field: string, value: string) => {
    setMappingValueRules(prev => prev.map(r => {
      if (r.id !== id) return r;
      const next = { ...r, [field]: value };
      // CSDL đổi -> reset bảng, trường tham chiếu & giá trị ánh xạ; bảng đổi -> reset trường tham chiếu & giá trị ánh xạ
      if (field === 'csdl') { next.refTable = ''; next.refField = ''; next.valueField = ''; }
      if (field === 'refTable') { next.refField = ''; next.valueField = ''; }
      return next;
    }));
  };

  const handleSaveMappingValueRules = () => {
    setMappingValueRules(prev => prev.map(r => ({ ...r, isSaved: true })));
  };

  const handleEditMappingValueRule = (id: number) => {
    setMappingValueRules(prev => prev.map(r => r.id === id ? { ...r, isSaved: false } : r));
  };

  // Matching Rules Handlers (std-2)
  const [matchingConfig, setMatchingConfig] = useState({
    field: 'so_cccd',
    action: 'Giữ bản ghi mới nhất',
    sortField: 'ngay_cap_nhat'
  });

  const handleUpdateMatchingConfig = (field: string, value: string) => {
    setMatchingConfig(prev => ({ ...prev, [field]: value }));
  };

  const handleOpenTargetConfig = () => {
    setIsSelectDBModalOpen(true);
  };

  const handleDownloadTargetFromConfig = () => {
    setIsSelectDBModalOpen(true);
  };

  const handleSelectTargetDB = (db: TargetDatabase) => {
    setSelectedTargetDB(db);
    setTargetConfigData({
      name: db.name,
      host: db.host,
      port: db.port,
      username: db.username,
      type: `DBT_${db.type.toUpperCase()}`
    });
    setIsSelectDBModalOpen(false);
    setIsMappingModalOpen(true);
  };

  const handleNextToMapping = (data: any) => {
    setTargetConfigData(data);
    setIsTargetConfigModalOpen(false);
    setIsMappingModalOpen(true);
  };

  const handleContinueMapping = (db: TargetDatabase) => {
    setSelectedTargetDB(db);
    setIsSelectDBModalOpen(false);
    setIsMappingModalOpen(true);
  };

  const [expandedSidebarGroups, setExpandedSidebarGroups] = useState<Record<string, boolean>>({ 'CSDL Hộ tịch điện tử': true });
  const toggleSidebarGroup = (groupName: string) => {
    setExpandedSidebarGroups(prev => ({ ...prev, [groupName]: !prev[groupName] }));
  };

  const [expandedRules, setExpandedRules] = useState<Record<string, boolean>>({
    'clean-4': true,
    'std-1': true,
    'trans-1': true
  });
  const [appliedRules, setAppliedRules] = useState<Record<string, boolean>>({
    'clean-4': true,
    'std-1': true,
    'trans-1': true
  });

  const toggleRuleExpansion = (ruleId: string) => {
    setExpandedRules(prev => ({ ...prev, [ruleId]: !prev[ruleId] }));
  };

  const FieldSelector = ({ multiple, selectedFields }: { multiple?: boolean, selectedFields?: string[] }) => (
    <div className="mb-4">
      <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
        Áp dụng cho trường (trường hợp để trống sẽ áp dụng cho tất cả):
      </label>
      <select defaultValue="" title="Field Selector" multiple={multiple} className={`w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-[13px] text-slate-700 focus:outline-none focus:border-blue-500 ${multiple ? 'min-h-[100px]' : ''}`}>
        {!multiple && <option value="" disabled hidden>-- Chọn trường dữ liệu --</option>}
        <option>Họ và tên</option>
        <option>Ngày sinh</option>
        <option>Số CCCD/CMND</option>
      </select>
    </div>
  );

  const mockErrors = [
    { id: 'ERR-01', field: 'Họ và tên', originalValue: 'Nguyễn Văn @', type: 'Sai định dạng', desc: 'Chứa ký tự đặc biệt', status: 'Chưa xử lý' },
    { id: 'ERR-02', field: 'Ngày sinh', originalValue: '1990/01/01', type: 'Sai định dạng', desc: 'Sai định dạng dd/mm/yyyy', status: 'Chưa xử lý' },
    { id: 'ERR-03', field: 'Số CMND', originalValue: '', type: 'Thiếu dữ liệu', desc: 'Không được để trống', status: 'Đã gửi về hệ thống nguồn' },
  ];

  const mockClassification = [
    { field: 'Số CCCD', publicLevel: 'Mật', sensLevel: 'Rất cao' },
    { field: 'Họ và tên', publicLevel: 'Công khai hạn chế', sensLevel: 'Cao' },
    { field: 'Ngày sinh', publicLevel: 'Nội bộ', sensLevel: 'Trung bình' },
  ];

  const mockHistory = [
    { id: '2961', dbName: 'CSDL_CongDan_TongHop_3', type: 'NEW', creator: 'administrator', time: '27-02-2026 14:18:21', status: 'SUCCESSFUL', fixedRecords: 481, fixAction: '', errorCode: '', serverId: '-1', startTime: '27-02-2026 14:18:31', endTime: '27-02-2026 14:19:25', processingTime: '55s', lastConnectTime: '' },
    { id: '2962', dbName: 'CSDL_CongDan_TongHop_3', type: 'DELETE', creator: 'administrator', time: '27-02-2026 14:17:47', status: 'SUCCESSFUL', fixedRecords: 0, fixAction: '', errorCode: '', serverId: '-1', startTime: '27-02-2026 14:17:50', endTime: '27-02-2026 14:18:00', processingTime: '10s', lastConnectTime: '' },
    { id: '2963', dbName: 'CSDL_CongDan_TongHop_3', type: 'NEW', creator: 'administrator', time: '27-02-2026 14:13:41', status: 'SUCCESSFUL', fixedRecords: 120, fixAction: '', errorCode: '', serverId: '-1', startTime: '27-02-2026 14:13:45', endTime: '27-02-2026 14:14:00', processingTime: '15s', lastConnectTime: '' },
    { id: '2964', dbName: 'CSDL_CongDan_TongHop_3', type: 'DELETE', creator: 'administrator', time: '27-02-2026 14:12:19', status: 'SUCCESSFUL', fixedRecords: 0, fixAction: '', errorCode: '', serverId: '-1', startTime: '27-02-2026 14:12:20', endTime: '27-02-2026 14:12:30', processingTime: '10s', lastConnectTime: '' },
    { id: '2965', dbName: 'CSDL_CongDan_TongHop_3', type: 'NEW', creator: 'administrator', time: '27-02-2026 13:48:16', status: 'SUCCESSFUL', fixedRecords: 350, fixAction: '', errorCode: '', serverId: '-1', startTime: '27-02-2026 13:48:20', endTime: '27-02-2026 13:49:00', processingTime: '40s', lastConnectTime: '' },
    { id: '2966', dbName: 'CSDL_CongDan_TongHop_3', type: 'DELETE', creator: 'administrator', time: '27-02-2026 13:44:06', status: 'SUCCESSFUL', fixedRecords: 0, fixAction: '', errorCode: '', serverId: '-1', startTime: '27-02-2026 13:44:10', endTime: '27-02-2026 13:44:15', processingTime: '5s', lastConnectTime: '' },
    { id: '2967', dbName: 'CSDL_CongDan_TongHop_3', type: 'NEW', creator: 'administrator', time: '27-02-2026 12:20:06', status: 'SUCCESSFUL', fixedRecords: 500, fixAction: '', errorCode: '', serverId: '-1', startTime: '27-02-2026 12:20:10', endTime: '27-02-2026 12:21:00', processingTime: '50s', lastConnectTime: '' },
  ];

  const activeService = datasets.find(s => s.id === activeServiceId) || datasets[0];

  // ===== 1 nguồn → nhiều CSDL đích (log 264) =====
  // Mỗi dataset có danh sách đích riêng (ánh xạ + điều kiện lọc riêng); quy tắc xử lý & lịch biểu dùng chung.
  const [targetsByDataset, setTargetsByDataset] = useState<Record<string, ProcessingTarget[]>>(
    () => (datasets[0] ? { [datasets[0].id]: seedTargets(datasets[0].id) } : {})
  );
  const targets = targetsByDataset[activeService?.id] || [];
  const setTargets = (fn: (prev: ProcessingTarget[]) => ProcessingTarget[]) =>
    setTargetsByDataset(prev => ({ ...prev, [activeService.id]: fn(prev[activeService.id] || []) }));
  const [editingTargetId, setEditingTargetId] = useState<string | null>(null);
  const editingTarget = targets.find(t => t.id === editingTargetId) || null;
  const [filterTarget, setFilterTarget] = useState<ProcessingTarget | null>(null);
  const [removeTarget, setRemoveTarget] = useState<ProcessingTarget | null>(null);
  const [runAction, setRunAction] = useState<RunAction | null>(null);
  const [processedTargetId, setProcessedTargetId] = useState('');
  // Id đã chọn có thể không còn (đổi dataset / gỡ đích) → rơi về đích đầu tiên
  const shownTargetId = targets.some(t => t.id === processedTargetId) ? processedTargetId : (targets[0]?.id || '');
  const [historyTargetFilter, setHistoryTargetFilter] = useState('');
  const targetLabel = (t: ProcessingTarget) => `${t.dbName} › ${t.table}`;
  const [history, setHistory] = useState(() => mockHistory.map((h, i) => ({
    ...h, target: i % 2 === 0 ? 'CSDL Kho DLDC › HS_KHAI_SINH' : 'CSDL Phân tích số liệu › DIP_PERSON'
  })));
  const nowText = () => {
    const d = new Date(); const p = (n: number) => String(n).padStart(2, '0');
    return `${p(d.getDate())}-${p(d.getMonth() + 1)}-${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  };

  const handleAddTarget = () => { setEditingTargetId(null); setIsSelectDBModalOpen(true); };
  const handleEditTargetMapping = (t: ProcessingTarget) => {
    setEditingTargetId(t.id);
    setSelectedTargetDB(initialTargetDatabases.find(db => db.id === t.dbId) || null);
    setIsMappingModalOpen(true);
  };
  const handleMappingSaved = ({ table, mappedCount }: { table: string; mappedCount: number }) => {
    const db = selectedTargetDB;
    if (!db) return false;
    if (targets.some(t => t.dbId === db.id && t.table === table && t.id !== editingTargetId)) {
      toast.error(`${db.name} › ${table} đã là CSDL đích của nguồn này – chọn bảng đích khác.`);
      return false;
    }
    if (editingTargetId) {
      setTargets(prev => prev.map(t => t.id === editingTargetId ? { ...t, table, mappedCount } : t));
      triggerToast('Thành công!', 'Đã cập nhật ánh xạ của CSDL đích.');
    } else {
      setTargets(prev => [...prev, { id: `${activeService.id}-${Date.now()}`, dbId: db.id, dbName: db.name, dbType: db.type, table, mappedCount, filter: [], hasData: false }]);
      triggerToast('Thành công!', `Đã thêm CSDL đích ${db.name} › ${table}.`);
    }
    setEditingTargetId(null);
    return true;
  };
  const handleRun = (ids: string[]) => {
    const action = runAction!;
    const time = nowText();
    const chosen = targets.filter(t => ids.includes(t.id));
    setTargets(prev => prev.map(t => !ids.includes(t.id) ? t : {
      ...t, hasData: action !== 'delete', lastRun: action === 'delete' ? t.lastRun : time.slice(0, 16)
    }));
    // Lịch sử: mỗi đích 1 dòng
    setHistory(prev => [
      ...chosen.map((t, i) => ({
        ...prev[0], id: String(Date.now() + i).slice(-4), dbName: t.dbName, target: targetLabel(t),
        type: action === 'convert' ? 'NEW' : action === 'update' ? 'UPDATE' : 'DELETE', creator: 'administrator',
        time, startTime: time, endTime: time, processingTime: '–', status: 'SUCCESSFUL', fixedRecords: 0
      })),
      ...prev
    ]);
    setRunAction(null);
    triggerToast('Thành công!', `Đã khởi tạo yêu cầu ${RUN_LABEL[action].toLowerCase()} cho ${ids.length} CSDL đích.`);
  };



  return (
    <div className="flex gap-6 h-[calc(100vh-64px)] -m-6 bg-slate-50 p-6" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Secondary Sidebar */}
      <div className="flex-shrink-0 h-full">
        <InnerSidebar
          title="Danh mục dữ liệu"
          items={datasets.map(d => ({ id: d.id, label: d.name }))}
          onSelectItem={setActiveServiceId}
          activeId={activeServiceId}
        />
      </div>

      {/* Main Content */}
      {/* Chiều cao khung nội dung = chiều cao tối đa của inner menu Danh mục dữ liệu (InnerSidebar: calc(100vh - 160px)) */}
      <div className="flex-1 self-start flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden relative shadow-sm" style={{ height: 'calc(100vh - 160px)' }}>
        {/* Tab Dữ liệu sau xử lý: khung không cuộn (flex cột) — phần còn lại chia cho bảng, chỉ bảng có thanh cuộn dọc */}
        <div className={`p-6 h-full ${activeTab === 'processed-data' ? 'flex flex-col overflow-hidden' : 'overflow-y-auto custom-scrollbar'}`}>
          <div className="flex justify-between items-center mb-2">
            <h1 className="font-bold text-slate-800" style={{ fontSize: '24px' }}>
              {activeTab === 'history' ? 'Lịch sử xử lý dữ liệu' :
                activeTab === 'processed-data' ? 'Dữ liệu sau xử lý' :
                activeTab === 'classification' ? 'Phân loại Dữ liệu' : 'Quản lý Quy tắc Xử lý'}
            </h1>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setIsSaveSuccessModalOpen(true)}
                title="Hoàn thành cấu hình"
                className="p-2.5 bg-blue-50 text-blue-600 border border-blue-200 rounded-md hover:bg-blue-100 transition-all shadow-sm active:scale-95"
              >
                <Check className="w-5 h-5" />
              </button>
              {/* Chạy theo từng CSDL đích: bấm → popup chọn đích (log 264) */}
              <button
                onClick={() => setRunAction('convert')}
                disabled={targets.length === 0}
                title={targets.length ? 'Chuyển đổi dữ liệu' : 'Chuyển đổi dữ liệu – chưa có CSDL đích'}
                className="p-2.5 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-md hover:bg-emerald-100 transition-all shadow-sm active:scale-95 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Play className="w-5 h-5" />
              </button>
              <button
                onClick={() => setRunAction('update')}
                disabled={targets.length === 0}
                title={targets.length ? 'Cập nhật dữ liệu' : 'Cập nhật dữ liệu – chưa có CSDL đích'}
                className="p-2.5 bg-[#EEF2FF] text-[#4F39F6] border border-[#C7D2FE] rounded-md hover:bg-[#E0E7FF] transition-all shadow-sm active:scale-95 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <button
                onClick={() => setRunAction('delete')}
                disabled={targets.length === 0}
                title={targets.length ? 'Xóa dữ liệu' : 'Xóa dữ liệu – chưa có CSDL đích'}
                className="p-2.5 bg-[#FEF2F2] text-[#E7000B] border border-[#FECACA] rounded-md hover:bg-[#FEE2E2] transition-all shadow-sm active:scale-95 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Trash2 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsScheduleModalOpen(true)}
                title="Thêm lịch biểu"
                className="p-2.5 bg-amber-50 text-amber-600 border border-amber-200 rounded-md hover:bg-amber-100 transition-all shadow-sm active:scale-95"
              >
                <Clock className="w-5 h-5" />
              </button>
              {/* BA chốt Q2a 16/12/2026: nút Giám sát tiến trình xử lý — mở tab Lịch sử xử lý dữ liệu */}
              <button
                type="button"
                onClick={() => setActiveTab('history')}
                title="Giám sát tiến trình xử lý"
                aria-label="Giám sát tiến trình xử lý"
                className="p-2.5 bg-[#FAF5FF] text-[#9810FA] border border-[#E9D4FF] rounded-md hover:bg-[#F3E8FF] transition-all shadow-sm active:scale-95"
              >
                <Activity className="w-5 h-5" />
              </button>

              <div className="w-px h-6 bg-slate-200 mx-2" />

            </div>
          </div>
          <p className="text-[13px] text-slate-500">Nguồn dữ liệu: {systemName} | Dữ liệu {activeService.name.toLowerCase()}</p>
          {/* CSDL đích (1 nguồn → nhiều đích, log 264): mỗi chip mở màn chi tiết CSDL đích */}
          <div className="flex flex-wrap items-center gap-2 mt-1 mb-6 text-[13px] text-slate-500">
            <span>CSDL đích ({targets.length}):</span>
            {targets.length === 0 && <span className="text-[#94A3B8]">Chưa cấu hình</span>}
            {targets.map(t => (
              <button
                key={t.id}
                type="button"
                onClick={() => (window as any).navigateToPage?.(`target-database-detail-${t.dbId}`)}
                title="Xem cơ sở dữ liệu"
                className="inline-flex items-center gap-1 h-7 px-2.5 rounded-2xl border border-[#CBD5E1] bg-white text-[13px] text-[#155DFC] hover:bg-[#EFF6FF] hover:border-[#94A3B8] outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors"
              >
                {targetLabel(t)}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>

          {/* Thẻ thống kê — compomennt.md 5.6.1 (PM 13/10/2026: bỏ tỷ lệ %) */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Số lượng Thu thập', value: '134', icon: Database, tone: 'bg-blue-50 text-blue-600' },
              { label: 'Số lượt đã làm sạch', value: '134', icon: Eraser, tone: 'bg-green-50 text-green-600' },
              { label: 'Số lượt đã chuẩn hóa', value: '0', icon: ListChecks, tone: 'bg-indigo-50 text-indigo-600' },
              { label: 'Số lượt đã biến đổi', value: '0', icon: Shuffle, tone: 'bg-purple-50 text-purple-600' },
            ].map(({ label, value, icon: Icon, tone }) => (
              <div key={label} className="bg-white rounded-2xl border border-[#E2E8F0] p-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg shrink-0 ${tone}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[16px] text-[#64748B]">{label}</div>
                    <div className="text-[16px] font-semibold text-[#0F172A]">{value}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex border-b border-slate-200 mb-6">
            <button
              onClick={() => setActiveTab('mapping')}
              className={`pb-3 px-4 font-medium border-b-2 mr-4 transition-colors ${activeTab === 'mapping'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              style={{ fontSize: '13px' }}
            >
              CSDL đích &amp; Ánh xạ
            </button>
            {!isOnlyTransform && (
              <>
                <button
                  onClick={() => setActiveTab('clean')}
                  className={`pb-3 px-4 font-medium border-b-2 mr-4 transition-colors ${activeTab === 'clean'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }`}
                  style={{ fontSize: '13px' }}
                >
                  Làm sạch (4)
                </button>
                <button
                  onClick={() => setActiveTab('standardize')}
                  className={`pb-3 px-4 font-medium border-b-2 mr-4 transition-colors ${activeTab === 'standardize'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }`}
                  style={{ fontSize: '13px' }}
                >
                  Chuẩn hóa (3)
                </button>
              </>
            )}
            <button
              onClick={() => setActiveTab('transform')}
              className={`pb-3 px-4 font-medium border-b-2 mr-4 transition-colors ${activeTab === 'transform'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              style={{ fontSize: '13px' }}
            >
              Biến đổi (3)
            </button>

            <button
              onClick={() => setActiveTab('classification')}
              className={`pb-3 px-4 font-medium border-b-2 mr-4 transition-colors ${activeTab === 'classification'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              style={{ fontSize: '13px' }}
            >
              Phân loại dữ liệu
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`pb-3 px-4 font-medium border-b-2 transition-colors ${activeTab === 'history'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              style={{ fontSize: '13px' }}
            >
              Lịch sử
            </button>
            <button
              onClick={() => setActiveTab('processed-data')}
              className={`pb-3 px-4 font-medium border-b-2 ml-4 transition-colors ${activeTab === 'processed-data'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              style={{ fontSize: '13px' }}
            >
              Dữ liệu sau xử lý
            </button>
          </div>

          <div className={activeTab === 'processed-data' ? 'flex-1 min-h-0 flex flex-col' : 'pt-4 pb-32 overflow-y-auto max-h-[calc(100vh-320px)] pr-2 custom-scrollbar'}>
            {activeTab === 'mapping' && (
              <TargetsPanel
                targets={targets}
                onAdd={handleAddTarget}
                onEditMapping={handleEditTargetMapping}
                onEditFilter={setFilterTarget}
                onRemove={setRemoveTarget}
                onOpenDb={(t) => (window as any).navigateToPage?.(`target-database-detail-${t.dbId}`)}
              />
            )}

            {activeTab === 'clean' && (
              <div className="flex flex-col">
                <RuleAccordion id="clean-1" expanded={!!expandedRules['clean-1']} onToggle={toggleRuleExpansion} title="Kiểm tra quy tắc về chuẩn định dạng">
                  <div className="space-y-6">
                    {formatRules.length > 0 && (
                      <div className="space-y-4">
                        {formatRules.map((rule) => (
                          <div key={rule.id} className={`flex gap-4 items-end relative p-4 ${ruleRowCls(rule.isSaved)}`}>
                            <div className="flex-1 min-w-0">
                              <label className={LABEL_CLS}>Trường áp dụng</label>
                              <select
                                disabled={rule.isSaved}
                                value={rule.field}
                                onChange={(e) => handleUpdateRule(rule.id, 'field', e.target.value)}
                                title="Trường áp dụng"
                                className={ruleFieldCls(rule.isSaved)}
                              >
                                <option value="" disabled hidden>-- Chọn trường áp dụng --</option>
                                <option value="Họ và tên">Họ và tên</option>
                                <option value="Số CCCD/CMND">Số CCCD/CMND</option>
                                <option value="Ngày sinh">Ngày sinh</option>
                                <option value="Địa chỉ">Địa chỉ</option>
                              </select>
                            </div>

                            <div className="flex-1 min-w-0">
                              <label className={LABEL_CLS}>Quy tắc định dạng</label>
                              <select
                                disabled={rule.isSaved}
                                value={rule.rule}
                                onChange={(e) => handleUpdateRule(rule.id, 'rule', e.target.value)}
                                title="Quy tắc định dạng"
                                className={ruleFieldCls(rule.isSaved)}
                              >
                                <option value="" disabled hidden>-- Chọn quy tắc định dạng --</option>

                                <option value="Đúng định dạng CCCD">Đúng định dạng CCCD</option>
                                <option value="Đúng định dạng Email">Đúng định dạng Email</option>
                                <option value="Đúng định dạng Số điện thoại">Đúng định dạng Số điện thoại</option>
                              </select>
                            </div>

                            <div className="flex-[1.5] min-w-0">
                              <label className={LABEL_CLS}>Xử lý ngoại lệ</label>
                              <div className="flex gap-3">
                                <select
                                  disabled={rule.isSaved}
                                  value={rule.action}
                                  onChange={(e) => handleUpdateRule(rule.id, 'action', e.target.value)}
                                  title="Xử lý ngoại lệ"
                                  className={`flex-1 min-w-0 ${ruleFieldCls(rule.isSaved)}`}
                                >
                                  <option value="" disabled hidden>-- Chọn xử lý ngoại lệ --</option>
                                  <option value="Loại bỏ bản ghi lỗi">Loại bỏ bản ghi lỗi</option>
                                </select>
                              </div>
                            </div>

                            <div className="flex items-center gap-1 h-10 shrink-0">
                              {rule.isSaved && (
                                <RowIconAction label="Chỉnh sửa" onClick={() => handleEditRule(rule.id)}><SquarePen className="w-4 h-4" /></RowIconAction>
                              )}
                              <RowIconAction label="Xóa" onClick={() => setFormatRules(prev => prev.filter(r => r.id !== rule.id))}><Trash2 className="w-4 h-4" /></RowIconAction>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-2 px-1">
                      <button type="button" onClick={handleAddRule} className={BTN_PRIMARY}>
                        <Plus className="w-4 h-4" />
                        Thêm quy tắc
                      </button>

                      {formatRules.some(r => !r.isSaved) && (
                        <button type="button" onClick={handleSaveRules} className={BTN_PRIMARY}>
                          Lưu quy tắc
                        </button>
                      )}
                    </div>
                  </div>
                </RuleAccordion>

                <RuleAccordion id="clean-2" expanded={!!expandedRules['clean-2']} onToggle={toggleRuleExpansion} title="Kiểm tra tính hợp lệ của dữ liệu">
                  <div className="space-y-6">
                    {validityRules.length > 0 && (
                      <div className="space-y-6">
                        {validityRules.map((rule) => {
                          const isGroup = rule.rule === 'AND' || rule.rule === 'OR';

                          return (
                            <div key={rule.id} className={`relative p-4 ${ruleRowCls(rule.isSaved)}`}>
                              {!isGroup ? (
                                <div className="flex gap-4 items-end">
                                  <div className="flex-1 min-w-0">
                                    <label className={LABEL_CLS}>Trường áp dụng</label>
                                    <select
                                      disabled={rule.isSaved}
                                      value={rule.field}
                                      onChange={(e) => handleUpdateValidityRule(rule.id, 'field', e.target.value)}
                                      title="Trường áp dụng"
                                      className={ruleFieldCls(rule.isSaved)}
                                    >
                                      <option value="" disabled hidden>-- Chọn trường áp dụng --</option>
                                      <option value="Họ và tên">Họ và tên</option>
                                      <option value="Số CCCD/CMND">Số CCCD/CMND</option>
                                      <option value="Ngày sinh">Ngày sinh</option>
                                      <option value="Địa chỉ">Địa chỉ</option>
                                    </select>
                                  </div>

                                  <div className="flex-[2] min-w-0 grid grid-cols-2 gap-4">
                                    <div className="min-w-0">
                                      <label className={LABEL_CLS}>Điều kiện hợp lệ</label>
                                      <select
                                        disabled={rule.isSaved}
                                        value={rule.rule}
                                        onChange={(e) => handleUpdateValidityRule(rule.id, 'rule', e.target.value)}
                                        title="Điều kiện hợp lệ"
                                        className={ruleFieldCls(rule.isSaved)}
                                      >
                                        <option value="" disabled hidden>-- Chọn điều kiện hợp lệ --</option>
                                        <option value="=">Bằng (=)</option>
                                        <option value="!=">Khác (!=)</option>
                                        <option value=">">Lớn hơn (&gt;)</option>
                                        <option value="<">Nhỏ hơn (&lt;)</option>
                                        <option value=">=">Lớn hơn hoặc bằng (&gt;=)</option>
                                        <option value="<=">Nhỏ hơn hoặc bằng (&lt;=)</option>
                                        <option value="IN">Thuộc danh sách (IN)</option>
                                        <option value="NOT IN">Không thuộc danh sách (NOT IN)</option>
                                        <option value="s%">Bắt đầu bằng (s%)</option>
                                        <option value="%s">Kết thúc bằng (%s)</option>
                                        <option value="%s%">Bao gồm (%s%)</option>
                                        <option value="REGEX">Khớp biểu thức nâng cao (REGEX)</option>
                                        <option value="AND">Kết hợp (AND)</option>
                                        <option value="OR">Hoặc (OR)</option>
                                      </select>
                                    </div>
                                    <div className="min-w-0">
                                      <label className={LABEL_CLS}>Giá trị kiểm tra</label>
                                      {(rule.rule === 'IN' || rule.rule === 'NOT IN') ? (
                                        <div className={`relative flex flex-wrap items-center gap-1.5 px-1.5 py-1 min-h-10 rounded-lg border ${rule.isSaved ? 'bg-[#F0F0F0] border-[rgba(0,0,0,0.26)]' : 'bg-white border-[#E2E8F0] focus-within:ring-2 focus-within:ring-blue-600'}`}>
                                          {rule.value.split(',').filter(t => t.trim()).map((tag, idx) => (
                                            <StatusTag
                                              key={idx}
                                              label={tag.trim()}
                                              variant="blue"
                                              icon={!rule.isSaved && (
                                                <button
                                                  type="button"
                                                  aria-label="Xóa giá trị"
                                                  onClick={() => {
                                                    const tags = rule.value.split(',').filter((_, i) => i !== idx);
                                                    handleUpdateValidityRule(rule.id, 'value', tags.join(','));
                                                  }}
                                                  className="hover:text-[#020817]"
                                                >
                                                  <X className="w-3 h-3" />
                                                </button>
                                              )}
                                            />
                                          ))}
                                          {!rule.isSaved && (
                                            <input
                                              type="text"
                                              placeholder="Nhập giá trị..."
                                              className="flex-1 bg-transparent border-none outline-none text-[13px] text-[#020817] min-w-[120px] px-1"
                                              onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                  const val = (e.target as HTMLInputElement).value.trim();
                                                  if (val) {
                                                    const currentTags = rule.value ? rule.value.split(',') : [];
                                                    if (!currentTags.includes(val)) {
                                                      handleUpdateValidityRule(rule.id, 'value', [...currentTags, val].join(','));
                                                    }
                                                    (e.target as HTMLInputElement).value = '';
                                                  }
                                                  e.preventDefault();
                                                }
                                              }}
                                            />
                                          )}
                                        </div>
                                      ) : (
                                        <input
                                          type="text"
                                          disabled={rule.isSaved}
                                          value={rule.value}
                                          onChange={(e) => handleUpdateValidityRule(rule.id, 'value', e.target.value)}
                                          placeholder="Nhập giá trị..."
                                          className={ruleFieldCls(rule.isSaved)}
                                        />
                                      )}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-1 h-10 shrink-0">
                                    {rule.isSaved && (
                                      <RowIconAction label="Chỉnh sửa" onClick={() => handleEditValidityRule(rule.id)}><SquarePen className="w-4 h-4" /></RowIconAction>
                                    )}
                                    <RowIconAction label="Xóa" onClick={() => setValidityRules(prev => prev.filter(r => r.id !== rule.id))}><Trash2 className="w-4 h-4" /></RowIconAction>
                                  </div>
                                </div>
                              ) : (
                                <div className="space-y-4">
                                  <div className="flex items-center justify-between">
                                    <select
                                      disabled={rule.isSaved}
                                      value={rule.rule}
                                      onChange={(e) => handleUpdateValidityRule(rule.id, 'rule', e.target.value)}
                                      className={`${ruleFieldCls(rule.isSaved)} !w-64`}
                                      title="Logic Operator"
                                    >
                                      <option value="AND">AND</option>
                                      <option value="OR">OR</option>
                                    </select>
                                    <div className="flex items-center gap-1 h-10 shrink-0">
                                      {rule.isSaved && (
                                        <RowIconAction label="Chỉnh sửa" onClick={() => handleEditValidityRule(rule.id)}><SquarePen className="w-4 h-4" /></RowIconAction>
                                      )}
                                      <RowIconAction label="Xóa" onClick={() => setValidityRules(prev => prev.filter(r => r.id !== rule.id))}><Trash2 className="w-4 h-4" /></RowIconAction>
                                    </div>
                                  </div>

                                  <div className="space-y-3">
                                    <div className="flex gap-4 items-center">
                                      <div className={`flex-1 ${FIELD_LABEL}`}>Trường áp dụng</div>
                                      <div className={`flex-1 ${FIELD_LABEL}`}>Điều kiện hợp lệ</div>
                                      <div className={`flex-1 ${FIELD_LABEL}`}>Giá trị kiểm tra</div>
                                      {!rule.isSaved && <div className="w-8" />}
                                    </div>
                                    {rule.conditions.map((cond, idx) => (
                                      <div key={cond.id} className="flex gap-4 items-center">
                                        <select
                                          disabled={rule.isSaved}
                                          value={cond.field}
                                          onChange={(e) => handleUpdateValidityCondition(rule.id, cond.id, 'field', e.target.value)}
                                          className={`flex-1 min-w-0 ${ruleFieldCls(rule.isSaved)}`}
                                          title="Trường"
                                        >
                                          <option value="" disabled hidden>-- Chọn trường áp dụng --</option>
                                          <option value="DIP_RefId">DIP_RefId</option>
                                          <option value="Họ và tên">Họ và tên</option>
                                          <option value="Số CCCD/CMND">Số CCCD/CMND</option>
                                          <option value="Ngày sinh">Ngày sinh</option>
                                          <option value="Địa chỉ">Địa chỉ</option>
                                        </select>
                                        <select
                                          disabled={rule.isSaved}
                                          value={cond.operator}
                                          onChange={(e) => handleUpdateValidityCondition(rule.id, cond.id, 'operator', e.target.value)}
                                          className={`flex-1 min-w-0 ${ruleFieldCls(rule.isSaved)}`}
                                          title="Toán tử"
                                        >
                                          <option value="=">=</option>
                                          <option value="!=">!=</option>
                                          <option value=">">&gt;</option>
                                          <option value="<">&lt;</option>
                                          <option value=">=">&gt;=</option>
                                          <option value="<=">&lt;=</option>
                                          <option value="IN">IN</option>
                                          <option value="NOT IN">NOT IN</option>
                                        </select>
                                        <input
                                          type="text"
                                          disabled={rule.isSaved}
                                          value={cond.value}
                                          onChange={(e) => handleUpdateValidityCondition(rule.id, cond.id, 'value', e.target.value)}
                                          placeholder="0"
                                          className={`flex-1 min-w-0 ${ruleFieldCls(rule.isSaved)}`}
                                        />
                                        {!rule.isSaved && rule.conditions.length > 1 && (
                                          <RowIconAction label="Xóa điều kiện" onClick={() => handleRemoveValidityCondition(rule.id, cond.id)}><Trash2 className="w-4 h-4" /></RowIconAction>
                                        )}
                                      </div>
                                    ))}
                                  </div>

                                  {!rule.isSaved && (
                                    <button type="button" onClick={() => handleAddValidityCondition(rule.id)} className={BTN_OUTLINE_BLUE}>
                                      <Plus className="w-4 h-4" />
                                      Thêm điều kiện
                                    </button>
                                  )}
                                </div>
                              )}

                              <div className="mt-4 pt-4 border-t border-[#E2E8F0]">
                                <label className={LABEL_CLS}>Xử lý ngoại lệ</label>
                                <div className="flex gap-3">
                                  <select
                                    disabled={rule.isSaved}
                                    value={rule.action}
                                    onChange={(e) => handleUpdateValidityRule(rule.id, 'action', e.target.value)}
                                    title="Xử lý ngoại lệ"
                                    className={`flex-1 min-w-0 ${ruleFieldCls(rule.isSaved)}`}
                                  >
                                    <option value="" disabled hidden>-- Chọn xử lý ngoại lệ --</option>
                                    <option value="Loại bỏ bản ghi">Loại bỏ bản ghi</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-2 px-1">
                      <button type="button" onClick={handleAddValidityRule} className={BTN_PRIMARY}>
                        <Plus className="w-4 h-4" />
                        Thêm quy tắc
                      </button>

                      {validityRules.some(r => !r.isSaved) && (
                        <button type="button" onClick={handleSaveValidityRules} className={BTN_PRIMARY}>
                          Lưu quy tắc
                        </button>
                      )}
                    </div>
                  </div>
                </RuleAccordion>
                <RuleAccordion id="clean-3" expanded={!!expandedRules['clean-3']} onToggle={toggleRuleExpansion} title="Xử lý, thay thế giá trị, thiếu dữ liệu">
                  <div className="space-y-6">
                    {missingValueRules.length > 0 && (
                      <div className="space-y-4">
                        {missingValueRules.map((rule) => (
                          <div key={rule.id} className={`flex gap-4 items-end relative p-4 ${ruleRowCls(rule.isSaved)}`}>
                            <div className="flex-1 min-w-0">
                              <label className={LABEL_CLS}>Trường áp dụng</label>
                              <select
                                disabled={rule.isSaved}
                                value={rule.field}
                                onChange={(e) => handleUpdateMissingValueRule(rule.id, 'field', e.target.value)}
                                title="Trường áp dụng"
                                className={ruleFieldCls(rule.isSaved)}
                              >
                                <option value="" disabled hidden>-- Chọn trường áp dụng --</option>
                                <option value="Họ và tên">Họ và tên</option>
                                <option value="Số CCCD/CMND">Số CCCD/CMND</option>
                                <option value="Ngày sinh">Ngày sinh</option>
                                <option value="Địa chỉ">Địa chỉ</option>
                              </select>
                            </div>

                            <div className="flex-1 min-w-0">
                              <label className={LABEL_CLS}>Chọn điều kiện</label>
                              <select
                                disabled={rule.isSaved}
                                value={rule.type}
                                onChange={(e) => handleUpdateMissingValueRule(rule.id, 'type', e.target.value)}
                                title="Chọn điều kiện"
                                className={ruleFieldCls(rule.isSaved)}
                              >
                                <option value="" disabled hidden>-- Chọn điều kiện --</option>
                                <option value="Bằng với">Bằng với</option>
                                <option value="Bắt đầu bằng">Bắt đầu bằng</option>
                                <option value="Kết thúc bằng">Kết thúc bằng</option>
                                <option value="Bao gồm">Bao gồm</option>
                              </select>
                            </div>

                            <div className="flex-1 min-w-0">
                              <label className={LABEL_CLS}>Nhập giá trị nguồn</label>
                              <input
                                type="text"
                                disabled={rule.isSaved}
                                value={rule.sourceValue || ''}
                                onChange={(e) => handleUpdateMissingValueRule(rule.id, 'sourceValue', e.target.value)}
                                placeholder="VD: null, empty"
                                className={ruleFieldCls(rule.isSaved)}
                              />
                            </div>

                            <div className="flex-1 min-w-0">
                              <label className={LABEL_CLS}>Giá trị thay thế</label>
                              <input
                                type="text"
                                disabled={rule.isSaved}
                                value={rule.value}
                                onChange={(e) => handleUpdateMissingValueRule(rule.id, 'value', e.target.value)}
                                placeholder="Nhập giá trị..."
                                className={ruleFieldCls(rule.isSaved)}
                              />
                            </div>

                            <div className="flex items-center gap-1 h-10 shrink-0">
                              {rule.isSaved && (
                                <RowIconAction label="Chỉnh sửa" onClick={() => handleEditMissingValueRule(rule.id)}><SquarePen className="w-4 h-4" /></RowIconAction>
                              )}
                              <RowIconAction label="Xóa" onClick={() => setMissingValueRules(prev => prev.filter(r => r.id !== rule.id))}><Trash2 className="w-4 h-4" /></RowIconAction>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-2 px-1">
                      <button type="button" onClick={handleAddMissingValueRule} className={BTN_PRIMARY}>
                        <Plus className="w-4 h-4" />
                        Thêm quy tắc
                      </button>

                      {missingValueRules.some(r => !r.isSaved) && (
                        <button type="button" onClick={handleSaveMissingValueRules} className={BTN_PRIMARY}>
                          Lưu quy tắc
                        </button>
                      )}
                    </div>
                  </div>
                </RuleAccordion>
              </div>
            )}

            {activeTab === 'standardize' && (
              <div className="flex flex-col">
                <RuleAccordion id="std-2" expanded={!!expandedRules['std-2']} onToggle={toggleRuleExpansion} title="Kiểm tra đối sánh tồn tại dựa trên trường khóa">
                  <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="min-w-0">
                        <label className={LABEL_CLS}>Trường làm khóa đối sánh</label>
                        <select
                          value={matchingConfig.field}
                          onChange={(e) => handleUpdateMatchingConfig('field', e.target.value)}
                          title="Trường làm khóa đối sánh"
                          className={INPUT_CLS}
                        >
                          <option value="" disabled hidden>-- Chọn trường làm khóa đối sánh --</option>
                          <option value="so_cccd">Số CCCD</option>
                          <option value="ma_so_thue">Mã số thuế</option>
                          <option value="so_dien_thoai">Số điện thoại</option>
                          <option value="email">Email</option>
                        </select>
                      </div>

                      <div className="min-w-0">
                        <label className={LABEL_CLS}>Xử lý ngoại lệ</label>
                        <select
                          value={matchingConfig.action}
                          onChange={(e) => handleUpdateMatchingConfig('action', e.target.value)}
                          title="Xử lý ngoại lệ"
                          className={INPUT_CLS}
                        >
                          <option value="" disabled hidden>-- Chọn xử lý ngoại lệ --</option>
                          <option value="Giữ bản ghi mới nhất">Giữ bản ghi mới nhất</option>
                          <option value="Giữ bản ghi cũ nhất">Giữ bản ghi cũ nhất</option>
                          <option value="Từ chối toàn bộ các bản ghi trùng">Từ chối toàn bộ các bản ghi trùng</option>
                        </select>
                      </div>

                      <div className="min-w-0">
                        <label className={LABEL_CLS}>Cột căn cứ sắp xếp</label>
                        <select
                          disabled={!(matchingConfig.action === 'Giữ bản ghi mới nhất' || matchingConfig.action === 'Giữ bản ghi cũ nhất')}
                          value={matchingConfig.sortField}
                          onChange={(e) => handleUpdateMatchingConfig('sortField', e.target.value)}
                          title="Cột căn cứ sắp xếp"
                          className={INPUT_CLS}
                        >
                          <option value="" disabled hidden>-- Chọn cột căn cứ sắp xếp --</option>
                          <option value="ngay_tao">Ngày tạo</option>
                          <option value="ngay_cap_nhat">Ngày cập nhật</option>
                          <option value="thoi_gian_gui">Thời gian gửi</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </RuleAccordion>
                <RuleAccordion id="std-3" expanded={!!expandedRules['std-3']} onToggle={toggleRuleExpansion} title="Xử lý vi phạm về ràng buộc thuộc tính tham chiếu">
                  <div className="space-y-6">
                    {referenceRules.length > 0 && (
                      <div className="space-y-4">
                        {referenceRules.map((rule) => (
                          <div key={rule.id} className={`relative p-4 ${ruleRowCls(rule.isSaved)}`}>
                            {/* Nút chỉnh sửa / xóa ở góc phải trên */}
                            <div className="absolute top-3 right-3 flex items-center gap-1">
                              {rule.isSaved && (
                                <RowIconAction label="Chỉnh sửa" onClick={() => handleEditReferenceRule(rule.id)}><SquarePen className="w-4 h-4" /></RowIconAction>
                              )}
                              <RowIconAction label="Xóa" onClick={() => setReferenceRules(prev => prev.filter(r => r.id !== rule.id))}><Trash2 className="w-4 h-4" /></RowIconAction>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pr-20">
                              {/* Trường áp dụng */}
                              <div className="min-w-0">
                                <label className={LABEL_CLS}>Trường áp dụng</label>
                                <select
                                  disabled={rule.isSaved}
                                  value={rule.field}
                                  onChange={(e) => handleUpdateReferenceRule(rule.id, 'field', e.target.value)}
                                  title="Trường áp dụng"
                                  className={ruleFieldCls(rule.isSaved)}
                                >
                                  <option value="" disabled hidden>-- Chọn trường áp dụng --</option>
                                  <option value="ma_tinh_thanh">Mã Tỉnh/Thành</option>
                                  <option value="ma_quan_huyen">Mã Quận/Huyện</option>
                                  <option value="ma_phuong_xa">Mã Phường/Xã</option>
                                  <option value="dan_toc">Dân tộc</option>
                                  <option value="quoc_tich">Quốc tịch</option>
                                </select>
                              </div>

                              {/* Chọn CSDL tham chiếu */}
                              <div className="min-w-0">
                                <label className={LABEL_CLS}>Chọn CSDL tham chiếu</label>
                                <select
                                  disabled={rule.isSaved}
                                  value={rule.csdl}
                                  onChange={(e) => handleUpdateReferenceRule(rule.id, 'csdl', e.target.value)}
                                  title="Chọn CSDL tham chiếu"
                                  className={ruleFieldCls(rule.isSaved)}
                                >
                                  <option value="" disabled hidden>-- Chọn CSDL tham chiếu --</option>
                                  {REFERENCE_CSDL_OPTIONS.map((o) => (
                                    <option key={o.value} value={o.value}>{o.label}</option>
                                  ))}
                                </select>
                              </div>

                              {/* Bảng tham chiếu (load theo CSDL) */}
                              <div className="min-w-0">
                                <label className={LABEL_CLS}>Bảng tham chiếu</label>
                                <select
                                  disabled={rule.isSaved || !rule.csdl}
                                  value={rule.refTable}
                                  onChange={(e) => handleUpdateReferenceRule(rule.id, 'refTable', e.target.value)}
                                  title="Bảng tham chiếu"
                                  className={ruleFieldCls(rule.isSaved)}
                                >
                                  <option value="" disabled hidden>-- Chọn bảng tham chiếu --</option>
                                  {(REFERENCE_TABLES_BY_CSDL[rule.csdl] || []).map((o) => (
                                    <option key={o.value} value={o.value}>{o.label}</option>
                                  ))}
                                </select>
                              </div>

                              {/* Trường tham chiếu (load theo bảng) */}
                              <div className="min-w-0">
                                <label className={LABEL_CLS}>Trường tham chiếu</label>
                                <select
                                  disabled={rule.isSaved || !rule.refTable}
                                  value={rule.refField}
                                  onChange={(e) => handleUpdateReferenceRule(rule.id, 'refField', e.target.value)}
                                  title="Trường tham chiếu"
                                  className={ruleFieldCls(rule.isSaved)}
                                >
                                  <option value="" disabled hidden>-- Chọn trường tham chiếu --</option>
                                  <option value="ma_danh_muc">Mã danh mục</option>
                                  <option value="ten_danh_muc">Tên danh mục</option>
                                  <option value="ma_code">Mã Code</option>
                                </select>
                              </div>

                              {/* Hành động */}
                              <div className="min-w-0">
                                <label className={LABEL_CLS}>Hành động</label>
                                <select
                                  disabled={rule.isSaved}
                                  value={rule.action}
                                  onChange={(e) => handleUpdateReferenceRule(rule.id, 'action', e.target.value)}
                                  title="Hành động"
                                  className={ruleFieldCls(rule.isSaved)}
                                >
                                  <option value="" disabled hidden>-- Chọn hành động --</option>
                                  <option value="Từ chối bản ghi vi phạm">Từ chối bản ghi vi phạm</option>
                                  <option value="Gán giá trị rỗng (NULL)">Gán giá trị rỗng (NULL)</option>
                                  <option value="Gán giá trị mặc định">Gán giá trị mặc định</option>
                                  <option value="Đánh dấu cảnh báo">Đánh dấu cảnh báo</option>
                                </select>
                              </div>

                              {/* Giá trị mặc định */}
                              <div className="min-w-0">
                                <label className={LABEL_CLS}>Giá trị mặc định</label>
                                <input
                                  type="text"
                                  disabled={rule.isSaved}
                                  value={rule.defaultValue}
                                  onChange={(e) => handleUpdateReferenceRule(rule.id, 'defaultValue', e.target.value)}
                                  placeholder="Nhập giá trị mặc định..."
                                  className={ruleFieldCls(rule.isSaved)}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-2 px-1">
                      <button type="button" onClick={handleAddReferenceRule} className={BTN_PRIMARY}>
                        <Plus className="w-4 h-4" />
                        Thêm quy tắc
                      </button>

                      {referenceRules.some(r => !r.isSaved) && (
                        <button type="button" onClick={handleSaveReferenceRules} className={BTN_PRIMARY}>
                          Lưu quy tắc
                        </button>
                      )}
                    </div>
                  </div>
                </RuleAccordion>
              </div>
            )}

            {activeTab === 'transform' && (
              <div className="flex flex-col">
                <RuleAccordion id="trans-1" expanded={!!expandedRules['trans-1']} onToggle={toggleRuleExpansion} title="Biến đổi định dạng dữ liệu">
                  <div className="space-y-6">
                    {transformRules.length > 0 && (
                      <div className="space-y-4">
                        {transformRules.map((rule) => (
                          <div key={rule.id} className={`flex gap-4 items-end relative p-4 ${ruleRowCls(rule.isSaved)}`}>
                            <div className="flex-1 min-w-0">
                              <label className={LABEL_CLS}>Trường áp dụng</label>
                              <select
                                disabled={rule.isSaved}
                                value={rule.field}
                                onChange={(e) => handleUpdateTransformRule(rule.id, 'field', e.target.value)}
                                title="Trường áp dụng"
                                className={ruleFieldCls(rule.isSaved)}
                              >
                                <option value="" disabled hidden>-- Chọn trường áp dụng --</option>
                                <option value="Họ và tên">Họ và tên</option>
                                <option value="Số CCCD/CMND">Số CCCD/CMND</option>
                                <option value="Ngày sinh">Ngày sinh</option>
                                <option value="Địa chỉ">Địa chỉ</option>
                              </select>
                            </div>

                            <div className="flex-1 min-w-0">
                              <label className={LABEL_CLS}>Kiểu dữ liệu</label>
                              <select
                                disabled={rule.isSaved}
                                value={rule.type}
                                onChange={(e) => handleUpdateTransformRule(rule.id, 'type', e.target.value)}
                                title="Kiểu dữ liệu"
                                className={ruleFieldCls(rule.isSaved)}
                              >
                                <option value="" disabled hidden>-- Chọn kiểu dữ liệu --</option>
                                <option value="Số thập phân">Số thập phân</option>
                                <option value="Số nguyên">Số nguyên</option>
                                <option value="Chuyển đôi từ unix timestamp">Chuyển đôi từ unix timestamp</option>
                                <option value="Thời gian">Thời gian</option>
                                <option value="Ngày tháng">Ngày tháng</option>
                                <option value="Tiền tệ">Tiền tệ</option>
                              </select>
                            </div>

                            <div className="flex-1 min-w-0">
                              <label className={LABEL_CLS}>Thông tin chuyển đổi</label>
                              <select
                                disabled={rule.isSaved}
                                value={rule.info}
                                onChange={(e) => handleUpdateTransformRule(rule.id, 'info', e.target.value)}
                                title="Thông tin chuyển đổi"
                                className={ruleFieldCls(rule.isSaved)}
                              >
                                <option value="" disabled hidden>-- Chọn thông tin chuyển đổi --</option>
                                <option value="dd/mm/yyyy">dd/mm/yyyy</option>
                                <option value="yyyy-mm-dd">yyyy-mm-dd</option>
                                <option value="0,000">0,000</option>
                                <option value="UPPERCASE">VIẾT HOA</option>
                                <option value="lowercase">viết thường</option>
                              </select>
                            </div>

                            <div className="flex-1 min-w-0">
                              <label className={LABEL_CLS}>Giá trị</label>
                              <input
                                type="text"
                                disabled={rule.isSaved}
                                value={rule.value}
                                onChange={(e) => handleUpdateTransformRule(rule.id, 'value', e.target.value)}
                                placeholder="Nhập giá trị..."
                                className={ruleFieldCls(rule.isSaved)}
                              />
                            </div>

                            <div className="flex items-center gap-1 h-10 shrink-0">
                              {rule.isSaved && (
                                <RowIconAction label="Chỉnh sửa" onClick={() => handleEditTransformRule(rule.id)}><SquarePen className="w-4 h-4" /></RowIconAction>
                              )}
                              <RowIconAction label="Xóa" onClick={() => setTransformRules(prev => prev.filter(r => r.id !== rule.id))}><Trash2 className="w-4 h-4" /></RowIconAction>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-2 px-1">
                      <button type="button" onClick={handleAddTransformRule} className={BTN_PRIMARY}>
                        <Plus className="w-4 h-4" />
                        Thêm quy tắc
                      </button>

                      {transformRules.some(r => !r.isSaved) && (
                        <button type="button" onClick={handleSaveTransformRules} className={BTN_PRIMARY}>
                          Lưu quy tắc
                        </button>
                      )}
                    </div>
                  </div>
                </RuleAccordion>

              </div>
            )}



            {activeTab === 'classification' && (
              <div className="flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-[13px] font-semibold text-slate-700">Phân loại toàn bảng (Mặc định)</h4>
                  <button
                    onClick={() => setIsEditClassifyModalOpen(true)}
                    style={{ padding: '8px 16px', borderRadius: '6px', fontWeight: 500 }}
                    className="flex items-center gap-2 text-[13px] text-[#334155] bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] hover:border-[#94A3B8] transition-colors"
                  >
                    <SquarePen className="w-4 h-4" />
                    Chỉnh sửa toàn bảng
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-orange-50/40 p-6 rounded-xl border border-orange-100 flex gap-4">
                    <div className="w-10 h-10 shrink-0 bg-orange-100/80 rounded-full flex items-center justify-center">
                      <Eye className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <div className="text-[13px] font-medium text-slate-500 mb-1">Mức độ công khai</div>
                      <div className="text-xl font-bold text-slate-800 mb-2">Nội bộ</div>
                      <div className="text-[13px] text-slate-600">Dữ liệu chỉ được sử dụng trong phạm vi nội bộ cơ quan, đơn vị. Không được công khai ra bên ngoài.</div>
                    </div>
                  </div>
                  <div className="bg-pink-50/40 p-6 rounded-xl border border-pink-100 flex gap-4">
                    <div className="w-10 h-10 shrink-0 bg-pink-100/80 rounded-full flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-pink-600" />
                    </div>
                    <div>
                      <div className="text-[13px] font-medium text-slate-500 mb-1">Mức độ nhạy cảm</div>
                      <div className="text-xl font-bold text-slate-800 mb-2">Cao</div>
                      <div className="text-[13px] text-pink-700">Dữ liệu có chứa thông tin cá nhân nhạy cảm theo quy định của Luật Bảo vệ dữ liệu cá nhân.</div>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-[13px] font-semibold text-slate-700 mb-4">Hướng dẫn phân loại</h4>
                  <div className="grid grid-cols-2 gap-8 text-[13px]">
                    <div>
                      <div className="font-medium text-slate-600 mb-3">Mức độ công khai:</div>
                      <ul className="space-y-2 text-slate-600 font-medium">
                        <li className="flex items-center gap-2"><Eye className="w-4 h-4 text-emerald-500" /> <span className="text-emerald-600">Công khai:</span> <span className="font-normal text-slate-500">Được phép công khai rộng rãi</span></li>
                        <li className="flex items-center gap-2"><Eye className="w-4 h-4 text-blue-500" /> <span className="text-blue-600">Công khai hạn chế:</span> <span className="font-normal text-slate-500">Có điều kiện</span></li>
                        <li className="flex items-center gap-2"><Lock className="w-4 h-4 text-orange-500" /> <span className="text-orange-600">Nội bộ:</span> <span className="font-normal text-slate-500">Chỉ trong cơ quan, đơn vị</span></li>
                        <li className="flex items-center gap-2"><EyeOff className="w-4 h-4 text-red-500" /> <span className="text-red-600">Mật:</span> <span className="font-normal text-slate-500">Bảo mật nghiêm ngặt</span></li>
                      </ul>
                    </div>
                    <div>
                      <div className="font-medium text-slate-600 mb-3">Mức độ nhạy cảm:</div>
                      <ul className="space-y-2 text-slate-600 font-medium">
                        <li className="flex items-center gap-2"><span className="text-emerald-600">Thấp:</span> <span className="font-normal text-slate-500">Thông tin công khai</span></li>
                        <li className="flex items-center gap-2"><span className="text-amber-500">Trung bình:</span> <span className="font-normal text-slate-500">Cần bảo vệ cơ bản</span></li>
                        <li className="flex items-center gap-2"><span className="text-red-500">Cao:</span> <span className="font-normal text-slate-500">Dữ liệu cá nhân nhạy cảm</span></li>
                        <li className="flex items-center gap-2"><span className="text-red-700">Rất cao:</span> <span className="font-normal text-slate-500">Bí mật cá nhân</span></li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-[13px] font-semibold text-slate-700">Phân loại theo từng trường dữ liệu</h4>
                  <button
                    onClick={() => setIsEditClassifyModalOpen(true)}
                    style={{ padding: '8px 16px', borderRadius: '6px', fontWeight: 500 }}
                    className="flex items-center gap-2 text-[13px] text-[#334155] bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] hover:border-[#94A3B8] transition-colors"
                  >
                    <SquarePen className="w-4 h-4" />
                    Chỉnh sửa các trường
                  </button>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
                  <table className="w-full border-collapse">
                    <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10">
                      <tr>
                        <th className="px-6 py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Tên Trường</th>
                        <th className="px-6 py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Mức Độ Công Khai</th>
                        <th className="px-6 py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Mức Độ Nhạy Cảm</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {mockClassification.map((item, idx) => (
                        <tr key={idx} className="hover:bg-blue-50/30 transition-all group">
                          <td className="px-6 py-4 text-center text-[13px] font-semibold text-slate-900">{item.field}</td>
                          <td className="px-6 py-4 text-center">
                            <StatusTag
                              label={item.publicLevel}
                              variant={item.publicLevel === 'Công khai hạn chế' ? 'blue' : item.publicLevel === 'Nội bộ' ? 'orange' : 'red'}
                              icon={
                                <>
                                  {item.publicLevel === 'Công khai hạn chế' && <Eye className="w-3.5 h-3.5" />}
                                  {item.publicLevel === 'Nội bộ' && <Lock className="w-3.5 h-3.5" />}
                                  {item.publicLevel === 'Mật' && <EyeOff className="w-3.5 h-3.5" />}
                                </>
                              }
                            />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <StatusTag
                              label={item.sensLevel}
                              variant={item.sensLevel === 'Thấp' ? 'emerald' : item.sensLevel === 'Cao' ? 'red' : 'red'}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'processed-data' && (
              <div className="space-y-4">
                {/* Chọn CSDL đích để xem dữ liệu sau xử lý (log 264) */}
                <div className="flex flex-wrap items-center gap-2">
                  <label htmlFor="processed-target" className="text-[13px] font-semibold text-[#020817]">CSDL đích:</label>
                  <select
                    id="processed-target"
                    className={`${INPUT_CLS} !w-auto min-w-[320px] cursor-pointer`}
                    value={shownTargetId}
                    onChange={(e) => setProcessedTargetId(e.target.value)}
                    disabled={targets.length === 0}
                  >
                    {targets.length === 0 && <option value="">Chưa có CSDL đích</option>}
                    {targets.map(t => <option key={t.id} value={t.id}>{targetLabel(t)}{t.hasData ? '' : ' (chưa có dữ liệu)'}</option>)}
                  </select>
                </div>
                {(() => {
                  const cur = targets.find(t => t.id === shownTargetId);
                  if (!cur) return <p className="py-10 text-center text-[13px] text-[#64748B]">Chưa cấu hình CSDL đích cho nguồn này.</p>;
                  if (!cur.hasData) return <p className="py-10 text-center text-[13px] text-[#64748B]">CSDL đích {targetLabel(cur)} chưa có dữ liệu – chạy Chuyển đổi dữ liệu cho đích này.</p>;
                  return <ProcessedDataTab key={cur.id} />;
                })()}
              </div>
            )}

            {activeTab === 'history' && (
              <div className="flex flex-col">
                <div className="relative mb-6">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" placeholder="Tìm kiếm theo tên quy tắc, thời gian..." className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:border-blue-500" />
                </div>
                {/* Lọc lịch sử theo CSDL đích (log 264) */}
                <div className="flex items-center gap-2 -mt-3 mb-4">
                  <label htmlFor="history-target" className="text-[13px] font-semibold text-[#020817]">CSDL đích:</label>
                  <select id="history-target" className={`${INPUT_CLS} !w-auto min-w-[320px] cursor-pointer`} value={historyTargetFilter} onChange={(e) => setHistoryTargetFilter(e.target.value)}>
                    <option value="">Tất cả CSDL đích</option>
                    {Array.from(new Set(history.map(h => h.target))).map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="bg-white border border-slate-200 overflow-hidden">
                  <table className="w-full border-collapse">
                    <thead className="bg-[#e9ecef] border-b border-slate-300">
                      <tr>
                        <th className="px-6 py-4 text-center text-[13px] font-bold text-slate-700 whitespace-nowrap w-24">Hoạt động</th>
                        <th className="px-6 py-4 text-center text-[13px] font-bold text-slate-700 whitespace-nowrap">Loại</th>
                        <th className="px-6 py-4 text-left text-[13px] font-bold text-slate-700 whitespace-nowrap">CSDL đích</th>
                        <th className="px-6 py-4 text-center text-[13px] font-bold text-slate-700 whitespace-nowrap">Người tạo</th>
                        <th className="px-6 py-4 text-center text-[13px] font-bold text-slate-700 whitespace-nowrap">Thời gian</th>
                        <th className="px-6 py-4 text-center text-[13px] font-bold text-slate-700 whitespace-nowrap">Trạng thái</th>
                        <th className="px-6 py-4 text-center text-[13px] font-bold text-slate-700 whitespace-nowrap w-24">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {history.filter(h => !historyTargetFilter || h.target === historyTargetFilter).map((item, idx) => (
                        <tr key={idx} className={`${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'} hover:bg-blue-50/30 transition-all`}>
                          <td className="px-6 py-4 text-center text-[13px] text-slate-700">{idx + 1}</td>
                          <td className="px-6 py-4 text-center text-[13px] text-slate-700">{item.type}</td>
                          <td className="px-6 py-4 text-left text-[13px] text-slate-700 whitespace-nowrap">{item.target}</td>
                          <td className="px-6 py-4 text-center text-[13px] text-slate-700">{item.creator}</td>
                          <td className="px-6 py-4 text-center text-[13px] text-slate-700">{item.time}</td>
                          <td className="px-6 py-4 text-center">
                            <StatusTag 
                              label={item.status === 'SUCCESSFUL' ? 'Thành công' : item.status} 
                              variant={item.status === 'SUCCESSFUL' ? 'emerald' : 'red'} 
                            />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <button
                              onClick={() => { setSelectedHistory(item); setIsHistoryDetailModalOpen(true); }}
                              className="w-8 h-8 text-[#155DFC] hover:bg-[#EFF6FF] rounded-lg transition-colors inline-flex items-center justify-center"
                              title="Xem chi tiết"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="py-3 text-center text-[13px] text-slate-700 border-t border-slate-200 bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors">
                    Xem tất cả
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>


      </div>

      {/* Popovers / Modals */}
      {/* Phân loại dữ liệu modal */}
      <BaseModal
        isOpen={isEditClassifyModalOpen}
        onClose={() => setIsEditClassifyModalOpen(false)}
        title="Cấu hình Phân loại Dữ liệu"
        subtitle="Thiết lập mức độ bảo mật và nhạy cảm cho bảng và các trường thông tin"
        maxWidth="max-w-4xl"
        customHeaderIcon={
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 mr-4">
            <Lock className="w-6 h-6" />
          </div>
        }
        footer={
          <div className="flex items-center justify-end gap-3 w-full">
            <button
              onClick={() => setIsEditClassifyModalOpen(false)}
              style={{ padding: '8px 16px', borderRadius: '6px', fontWeight: 500 }}
              className="text-[13px] text-white bg-[#6C757D] border border-[#6C757D] hover:bg-[#5A6268] transition-all"
            >
              Hủy bỏ
            </button>
            <button
              onClick={() => {
                setIsEditClassifyModalOpen(false);
              }}
              style={{ padding: '8px 16px', borderRadius: '6px', fontWeight: 500 }}
              className="text-[13px] text-white bg-[#155DFC] hover:bg-[#1447E6] transition-all shadow-md active:scale-95"
            >
              Lưu cấu hình
            </button>
          </div>
        }
      >
        <div className="py-2 space-y-8">
          {/* Phân loại cấp Bảng */}
          <div>
            <h4 className="text-[15px] font-bold text-slate-800 mb-4 flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full bg-blue-600"></div>
              Phân loại toàn bảng (Áp dụng mặc định)
            </h4>
            <div className="grid grid-cols-2 gap-8 bg-slate-50/50 p-6 rounded-2xl border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
              <div className="relative z-10 space-y-2">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">Mức độ công khai</label>
                <select title="Mức độ công khai" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] text-slate-700 focus:outline-none focus:border-blue-500 transition-all">
                  <option>Công khai</option>
                  <option>Công khai hạn chế</option>
                  <option selected>Nội bộ</option>
                  <option>Mật</option>
                </select>
                <p className="text-[11px] text-slate-400 mt-2 font-medium">Áp dụng cho các trường chưa được cấu hình riêng lẻ.</p>
              </div>
              <div className="relative z-10 space-y-2">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">Mức độ nhạy cảm</label>
                <select title="Mức độ nhạy cảm" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] text-slate-700 focus:outline-none focus:border-blue-500 transition-all">
                  <option>Thấp</option>
                  <option>Trung bình</option>
                  <option selected>Cao</option>
                  <option>Rất cao</option>
                </select>
              </div>
            </div>
          </div>

          {/* Phân loại cấp Trường */}
          <div>
            <h4 className="text-[15px] font-bold text-slate-800 mb-4 flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full bg-fuchsia-600"></div>
              Phân loại các trường ngoại lệ
            </h4>
            <p className="text-[13px] text-slate-500 mb-5 font-medium">
              Cấu hình mức độ cho các trường thông tin cụ thể (mức độ này sẽ ưu tiên ghi đè lên mức phân loại toàn bảng).
            </p>

            <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                    <th className="px-6 py-4 w-[30%]">Tên trường</th>
                    <th className="px-6 py-4 w-[35%]">Mức độ công khai</th>
                    <th className="px-6 py-4 w-[35%]">Mức độ nhạy cảm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {mockClassification.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-700 text-[13px]">{item.field}</td>
                      <td className="px-6 py-4">
                        <select title="Mức công khai" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[13px] text-slate-700 focus:outline-none focus:border-blue-500 transition-all" defaultValue={item.publicLevel}>
                          <option className="text-slate-400">-- Theo mặc định bảng --</option>
                          <option>Công khai</option>
                          <option>Công khai hạn chế</option>
                          <option>Nội bộ</option>
                          <option>Mật</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <select title="Mức nhạy cảm" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[13px] text-slate-700 focus:outline-none focus:border-blue-500 transition-all" defaultValue={item.sensLevel}>
                          <option className="text-slate-400">-- Theo mặc định bảng --</option>
                          <option>Thấp</option>
                          <option>Trung bình</option>
                          <option>Cao</option>
                          <option>Rất cao</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                  {/* Empty state entry */}
                  <tr className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-6 py-4 font-bold text-slate-400 group-hover:text-slate-700 text-[13px] transition-colors">Địa chỉ thường trú</td>
                    <td className="px-6 py-4">
                      <select title="Mức công khai" className="w-full px-4 py-2 bg-transparent border border-slate-200 border-dashed rounded-xl text-[13px] text-slate-400 focus:text-slate-700 focus:border-blue-500 focus:border-solid transition-all">
                        <option selected className="text-slate-400">-- Theo mặc định bảng --</option>
                        <option>Công khai</option>
                        <option>Công khai hạn chế</option>
                        <option>Nội bộ</option>
                        <option>Mật</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <select title="Mức nhạy cảm" className="w-full px-4 py-2 bg-transparent border border-slate-200 border-dashed rounded-xl text-[13px] text-slate-400 focus:text-slate-700 focus:border-blue-500 focus:border-solid transition-all">
                        <option selected className="text-slate-400">-- Theo mặc định bảng --</option>
                        <option>Thấp</option>
                        <option>Trung bình</option>
                        <option>Cao</option>
                        <option>Rất cao</option>
                      </select>
                    </td>
                  </tr>
                  {/* Empty state entry 2 */}
                  <tr className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-6 py-4 font-bold text-slate-400 group-hover:text-slate-700 text-[13px] transition-colors">Quê quán</td>
                    <td className="px-6 py-4">
                      <select title="Mức công khai" className="w-full px-4 py-2 bg-transparent border border-slate-200 border-dashed rounded-xl text-[13px] text-slate-400 focus:text-slate-700 focus:border-blue-500 focus:border-solid transition-all">
                        <option selected className="text-slate-400">-- Theo mặc định bảng --</option>
                        <option>Công khai</option>
                        <option>Công khai hạn chế</option>
                        <option>Nội bộ</option>
                        <option>Mật</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <select title="Mức nhạy cảm" className="w-full px-4 py-2 bg-transparent border border-slate-200 border-dashed rounded-xl text-[13px] text-slate-400 focus:text-slate-700 focus:border-blue-500 focus:border-solid transition-all">
                        <option selected className="text-slate-400">-- Theo mặc định bảng --</option>
                        <option>Thấp</option>
                        <option>Trung bình</option>
                        <option>Cao</option>
                        <option>Rất cao</option>
                      </select>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </BaseModal>


      {/* Xác nhận gửi modal */}
      <BaseModal
        isOpen={isSendPopupOpen}
        onClose={() => setIsSendPopupOpen(false)}
        title="Xác nhận gửi yêu cầu xử lý"
        maxWidth="max-w-lg"
        footer={
          <div className="flex items-center justify-end gap-3 w-full">
            <button
              onClick={() => setIsSendPopupOpen(false)}
              style={{ padding: '8px 16px', borderRadius: '6px', fontWeight: 500 }}
              className="text-[13px] text-white bg-[#6C757D] border border-[#6C757D] hover:bg-[#5A6268] transition-all"
            >
              Hủy bỏ
            </button>
            <button
              onClick={() => setIsSendPopupOpen(false)}
              style={{ padding: '8px 16px', borderRadius: '6px', fontWeight: 500 }}
              className="text-[13px] text-white bg-[#155DFC] hover:bg-[#1447E6] transition-all flex items-center gap-2 shadow-md active:scale-95"
            >
              <Send className="w-4 h-4" />
              Xác nhận Gửi
            </button>
          </div>
        }
      >
        <div className="py-4">
          <div className="flex gap-5">
            <div className="w-14 h-14 shrink-0 bg-blue-50 border-2 border-blue-100 rounded-2xl flex items-center justify-center shadow-sm">
              <Send className="w-6 h-6 text-blue-600" />
            </div>
            <div className="space-y-3">
              <p className="text-[13px] text-slate-600 leading-relaxed">
                Hệ thống sẽ chuyển danh sách gồm <strong className="text-slate-900 font-bold underline decoration-blue-200 decoration-4">10 bản ghi lỗi (Chưa xử lý)</strong> về hệ thống nghiệp vụ nguồn (<span className="font-bold text-blue-700">{systemName}</span>) để rà soát và khắc phục dữ liệu gốc.
              </p>
              <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-xl border border-amber-100">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-amber-700 text-xs font-medium italic">
                  Lưu ý: Các bản ghi "Đã gửi về hệ thống nguồn" sẽ không bị ảnh hưởng bởi hành động này.
                </p>
              </div>
            </div>
          </div>
        </div>
      </BaseModal>




      <SelectTargetDatabaseModal
        isOpen={isSelectDBModalOpen}
        onClose={() => setIsSelectDBModalOpen(false)}
        onContinue={handleSelectTargetDB}
      />

      <DataMappingModal
        isOpen={isMappingModalOpen}
        onClose={() => setIsMappingModalOpen(false)}
        targetDatabase={selectedTargetDB}
        sourceDatasetName={activeService.name}
        initialTable={editingTarget?.table}
        onSave={handleMappingSaved}
      />

      {/* 1 nguồn → nhiều CSDL đích (log 264) */}
      <TargetFilterModal
        target={filterTarget}
        onClose={() => setFilterTarget(null)}
        onSave={(filter) => {
          setTargets(prev => prev.map(t => t.id === filterTarget?.id ? { ...t, filter } : t));
          setFilterTarget(null);
          triggerToast('Thành công!', 'Đã lưu điều kiện lọc của CSDL đích.');
        }}
      />
      <RunTargetsModal action={runAction} targets={targets} onClose={() => setRunAction(null)} onConfirm={handleRun} />
      <ConfirmModal
        isOpen={!!removeTarget}
        onClose={() => setRemoveTarget(null)}
        onConfirm={() => {
          setTargets(prev => prev.filter(t => t.id !== removeTarget?.id));
          setRemoveTarget(null);
          triggerToast('Thành công!', 'Đã gỡ CSDL đích khỏi nguồn.');
        }}
        title="Gỡ CSDL đích"
        type="delete"
        confirmText="Gỡ"
        cancelText="Hủy bỏ"
        message={<div>Gỡ <b>{removeTarget ? targetLabel(removeTarget) : ''}</b> khỏi nguồn <b>{activeService.name}</b>? Cấu hình ánh xạ và điều kiện lọc của đích này sẽ bị xóa; các đích khác không ảnh hưởng.</div>}
      />

      <ScheduleManagementModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        systemName={systemName}
        datasetName={activeService.name}
      />

      {/* History Detail Modal */}
      <BaseModal
        isOpen={isHistoryDetailModalOpen}
        onClose={() => setIsHistoryDetailModalOpen(false)}
        title="Xem chi tiết lịch sử hoạt động"
        maxWidth="max-w-4xl"
      >
        <div className="py-2">
          <div className="grid grid-cols-2 gap-x-10 gap-y-0 text-[13px]">
            {/* Column 1 */}
            <div className="flex flex-col">
              <div className="flex px-3 py-3 bg-slate-50/50 border-b border-white items-center">
                <div className="w-[140px] font-bold text-slate-700">Mã yêu cầu:</div>
                <div className="flex-1 text-slate-700 text-right">{selectedHistory?.id}</div>
              </div>
              <div className="flex px-3 py-3 border-b border-white items-center">
                <div className="w-[140px] font-bold text-slate-700">Tên CSDL:</div>
                <div className="flex-1 text-slate-700 text-right truncate">{selectedHistory?.dbName}</div>
              </div>
              <div className="flex px-3 py-3 bg-slate-50/50 border-b border-white items-center">
                <div className="w-[140px] font-bold text-slate-700">Trạng thái:</div>
                <div className="flex-1 text-slate-700 text-right">{selectedHistory?.status}</div>
              </div>
              <div className="flex px-3 py-3 border-b border-white items-center">
                <div className="w-[200px] font-bold text-slate-700">Số liệu không đạt chuẩn đã được khắc phục:</div>
                <div className="flex-1 text-slate-700 text-right">{selectedHistory?.fixedRecords}</div>
              </div>
              <div className="flex px-3 py-3 bg-slate-50/50 border-b border-white items-center">
                <div className="w-[140px] font-bold text-slate-700">Hoạt động khắc phục:</div>
                <div className="flex-1 text-slate-700 text-right">{selectedHistory?.fixAction || 'Không có'}</div>
              </div>
              <div className="flex px-3 py-3 border-b border-white items-center">
                <div className="w-[140px] font-bold text-slate-700">Mã lỗi:</div>
                <div className="flex-1 text-slate-700 text-right">{selectedHistory?.errorCode || 'N/A'}</div>
              </div>
              <div className="flex px-3 py-3 bg-slate-50/50 border-b border-white items-center">
                <div className="w-[140px] font-bold text-slate-700">Thông Tin máy chủ:</div>
                <div className="flex-1 text-slate-700 text-right">{selectedHistory?.serverId}</div>
              </div>
              <div className="flex px-3 py-3 border-b border-white items-center">
                <div className="w-[140px] font-bold text-slate-700">Loại:</div>
                <div className="flex-1 text-slate-700 text-right">{selectedHistory?.type}</div>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col">
              <div className="flex px-3 py-3 bg-slate-50/50 border-b border-white items-center">
                <div className="w-[140px] font-bold text-slate-700">Người tạo:</div>
                <div className="flex-1 text-slate-700 text-right">{selectedHistory?.creator}</div>
              </div>
              <div className="flex px-3 py-3 border-b border-white items-center">
                <div className="w-[140px] font-bold text-slate-700">Thời gian khởi tạo:</div>
                <div className="flex-1 text-slate-700 text-right">{selectedHistory?.time}</div>
              </div>
              <div className="flex px-3 py-3 bg-slate-50/50 border-b border-white items-center">
                <div className="w-[160px] font-bold text-slate-700">Thời gian kết nối lần cuối:</div>
                <div className="flex-1 text-slate-700 text-right">{selectedHistory?.lastConnectTime || 'N/A'}</div>
              </div>
              <div className="flex px-3 py-3 border-b border-white items-center">
                <div className="w-[140px] font-bold text-slate-700">Thời gian bắt đầu:</div>
                <div className="flex-1 text-slate-700 text-right">{selectedHistory?.startTime}</div>
              </div>
              <div className="flex px-3 py-3 bg-slate-50/50 border-b border-white items-center">
                <div className="w-[140px] font-bold text-slate-700">Thời gian hoàn thành:</div>
                <div className="flex-1 text-slate-700 text-right">{selectedHistory?.endTime}</div>
              </div>
              <div className="flex px-3 py-3 border-b border-white items-center">
                <div className="w-[140px] font-bold text-slate-700">Thời gian xử lý:</div>
                <div className="flex-1 text-slate-700 text-right">{selectedHistory?.processingTime}</div>
              </div>
            </div>
          </div>
        </div>
      </BaseModal>
      {/* Delete Data Confirmation Modal */}
      <BaseModal
        isOpen={isDeleteDataModalOpen || isEditMappingCheckModalOpen}
        onClose={() => {
          setIsDeleteDataModalOpen(false);
          setIsEditMappingCheckModalOpen(false);
        }}
        title={isDeleteDataModalOpen ? 'Xác nhận xóa ánh xạ' : 'Yêu cầu xóa dữ liệu'}
        maxWidth="max-w-lg"
      >
        <div className="p-2">
          <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mb-8 mx-auto">
            <AlertCircle className="w-10 h-10 text-rose-600" />
          </div>
          <p className="text-slate-500 text-center text-[13px] leading-relaxed mb-10 px-4">
            Hệ thống yêu cầu bạn phải <strong>xóa toàn bộ dữ liệu đã thu thập và xử lý</strong> trước khi thực hiện {isDeleteDataModalOpen ? 'xóa' : 'chỉnh sửa'} cấu hình ánh xạ để đảm bảo tính nhất quán của dữ liệu.
          </p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                const wasDelete = isDeleteDataModalOpen;
                setIsDeleteDataModalOpen(false);
                setIsEditMappingCheckModalOpen(false);
                if (wasDelete) {
                  setSelectedTargetDB(null);
                }
                triggerToast('Thành công!', 'Xóa dữ liệu thành công.');
              }}
              style={{ padding: '12px 16px', borderRadius: '6px', fontWeight: 500 }}
              className="w-full bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-all shadow-lg active:scale-95"
            >
              Xác nhận xóa dữ liệu
            </button>
            <button
              onClick={() => {
                setIsDeleteDataModalOpen(false);
                setIsEditMappingCheckModalOpen(false);
              }}
              style={{ padding: '12px 16px', borderRadius: '6px', fontWeight: 500 }}
              className="w-full bg-[#6C757D] text-white hover:bg-[#5A6268] transition-all active:scale-95"
            >
              Hủy bỏ
            </button>
          </div>
        </div>
      </BaseModal>

      {/* Toast Notification */}
      {showToast && (
        <Portal>
          <div className="fixed top-24 right-6 z-[1000000] transform transition-all duration-300 ease-out">
            <div className="flex items-center gap-4 px-5 py-4 bg-white border border-slate-200 rounded-xl shadow-2xl min-w-[320px] ring-1 ring-black/5">
              <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-[13px] font-bold text-slate-900">{toastConfig.title}</p>
                <p className="text-[13px] text-slate-500">{toastConfig.message}</p>
              </div>
              <button 
                onClick={() => setShowToast(false)}
                className="ml-auto p-1.5 text-[#64748B] hover:bg-[#F1F5F9] rounded-lg transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Portal>
      )}

      <BaseModal
        isOpen={isUpdateSuccessModalOpen}
        onClose={() => setIsUpdateSuccessModalOpen(false)}
        title="Chuyển đổi dữ liệu"
        maxWidth="max-w-md"
      >
        <div className="flex flex-col items-center py-4">
          <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mb-5 ring-4 ring-emerald-100">
            <CheckCircle className="w-7 h-7 text-emerald-600" />
          </div>
          <p className="text-[13px] font-bold text-center leading-relaxed px-4 mb-6 text-slate-800">
            Khởi tạo yêu cầu cập nhật dữ liệu thành công!
          </p>
          <div className="flex justify-center w-full">
            <button 
              onClick={() => setIsUpdateSuccessModalOpen(false)}
              style={{ padding: '8px 16px', borderRadius: '6px', fontWeight: 500 }}
              className="bg-white text-[#334155] border border-[#CBD5E1] text-[13px] hover:bg-[#F8FAFC] hover:border-[#94A3B8] transition-all shadow-sm active:scale-95"
            >
              Đóng
            </button>
          </div>
        </div>
      </BaseModal>

      <BaseModal
        isOpen={isSaveSuccessModalOpen}
        onClose={() => setIsSaveSuccessModalOpen(false)}
        title="Hoàn thành cấu hình"
        maxWidth="max-w-md"
      >
        <div className="flex flex-col items-center py-4">
          <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mb-5 ring-4 ring-emerald-100">
            <CheckCircle className="w-7 h-7 text-emerald-600" />
          </div>
          <p className="text-[13px] font-bold text-center leading-relaxed px-4 mb-6 text-slate-800">
            Lưu các cấu hình xử lý dữ liệu thành công!
          </p>
          <div className="flex justify-center w-full">
            <button 
              onClick={() => setIsSaveSuccessModalOpen(false)}
              style={{ padding: '8px 16px', borderRadius: '6px', fontWeight: 500 }}
              className="bg-white text-[#334155] border border-[#CBD5E1] text-[13px] hover:bg-[#F8FAFC] hover:border-[#94A3B8] transition-all shadow-sm active:scale-95"
            >
              Đóng
            </button>
          </div>
        </div>
      </BaseModal>
    </div>
  );
}
