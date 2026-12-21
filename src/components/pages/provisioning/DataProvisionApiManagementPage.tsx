import React, { useState, useEffect, useMemo, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { DELETED_SERVICE_CODES_KEY, loadProvisionServices } from './DataProvisionServiceSetupPage';
import { type AccessLimit, DEFAULT_ACCESS_LIMIT, loadAccessLimit, hasAccessLimit, describeCycle, describeWindows } from './accessLimit';
import {
  Server, GitCompare, Shield, History, Search, Filter, Plus,
  Trash2, Edit, Key, Clock, Calendar, CheckCircle2, XCircle, AlertTriangle, FileJson, Power, FileText, Users, KeyRound, RefreshCw, Lock, Unlock, Copy,
  ChevronDown, ChevronRight, X, Eye, MoreVertical, SlidersHorizontal, Ban, Database, Info
} from 'lucide-react';
import { toast } from 'sonner';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '../../ui/dropdown-menu';
import { Tooltip, TooltipTrigger, TooltipContent } from '../../ui/tooltip';
import { ConfirmModal } from '../../common/ConfirmModal';
import {
  Badge, TruncatedText, RowIconAction, Pagination, tabClass, BTN_PRIMARY, BTN_OUTLINE, BTN_DESTRUCTIVE, BTN_GHOST_ICON,
  ROW_ICON_BTN, MENU_ITEM, TOOLTIP_CLS, INPUT_CLS as BASE_INPUT_CLS, VIEW_FIELD_CLS, SEARCH_INPUT_CLS, SEARCH_BTN_CLS, filterBtnClass, FILTER_GRID_CLS, FILTER_LABEL, normalizeSearch, isoToDisplayDate, BTN_CANCEL
} from '../collection/collectionUi';
// Ô nhập chuẩn + quy tắc ô bị khóa ở màn Xem chi tiết (giá trị đen, placeholder xám)
const INPUT_CLS = `${BASE_INPUT_CLS} ${VIEW_FIELD_CLS}`;

import { ProvisionApiModal } from './modals/ProvisionApiModal';
import { ProvisionReconciliationApiModal } from './modals/ProvisionReconciliationApiModal';
import { ProvisionAccessControlModal } from './modals/ProvisionAccessControlModal';
import { ProvisionVersionHistoryModal } from './modals/ProvisionVersionHistoryModal';
import { ProvisionAccountModal } from './modals/ProvisionAccountModal';

import { MenuAction } from '../collection/collectionUi';
import { ScopeDimensionTab } from './scope/ScopeDimensionTab';
import { AccountScopeSummary } from './scope/AccountScopeSection';
import { useScopeDimensions, useServiceScopeMap, scopeFieldsOf, scopeValueLabel, DEFAULT_ACCOUNT_SCOPES } from './scope/scopeData';


// Nút ⋯ mở menu thao tác khác (tooltip chỉ hiện khi hover)
const MoreActionsTrigger = () => (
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
);

// Ngày + giờ hiển thị 2 dòng (mục 5.3.3)
const DateTimeCell = ({ value }: { value: string }) => {
  const [d, t] = formatDateTime(value).split(' ');
  return (
    <>
      <div>{d}</div>
      {t && <div className="text-[#64748B]">{t}</div>}
    </>
  );
};

const TH = 'px-3 py-[13px] leading-4 text-left font-bold text-black whitespace-nowrap text-[13px]';
const TH_ACTION = `${TH.replace('text-left', 'text-center')} w-px sticky right-0 z-[1] bg-[#F8FAFC] shadow-[-1px_0_0_#E2E8F0]`;
const TR = 'group h-12 bg-white border-b border-[#E0E0E0] hover:bg-[#F8FAFC] transition-colors';
const TD = 'px-3 py-1 text-left text-[13px] text-black';
const TD_ACTION = 'px-3 py-1 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F8FAFC] transition-colors shadow-[-1px_0_0_#E2E8F0]';
const EMPTY_TD = 'py-16 text-center text-[13px] text-[#64748B]';
const TABLE_WRAP = 'bg-white rounded-lg border border-[#E2E8F0] overflow-hidden';
const TABLE_CLS = 'w-full border-collapse collection-table text-[13px]';

const formatDateTime = (dateStr: string) => {
  if (!dateStr) return '';
  if (/^\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}$/.test(dateStr)) return dateStr;
  const spaceSplit = dateStr.split(' ');
  if (spaceSplit.length === 2) {
    const [dStr, tStr] = spaceSplit;
    const dParts = dStr.split('-');
    if (dParts.length === 3) {
      return `${dParts[2]}/${dParts[1]}/${dParts[0]} ${tStr}`;
    }
  }
  const parts = dateStr.split('-');
  if (parts.length === 3 && !dateStr.includes('T') && !dateStr.includes(' ')) {
    return `${parts[2]}/${parts[1]}/${parts[0]} 08:00:00`;
  }
  try {
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      const h = String(d.getHours()).padStart(2, '0');
      const m = String(d.getMinutes()).padStart(2, '0');
      const s = String(d.getSeconds()).padStart(2, '0');
      return `${day}/${month}/${year} ${h}:${m}:${s}`;
    }
  } catch (e) { }
  return dateStr;
};

// ── Tab Phân quyền truy cập: mức truy cập + CSDL của API (log 288) ──
// Công khai = không phân quyền, mọi API key hợp lệ đều gọi được; chỉ API Hạn chế mới cấp quyền cho đơn vị.
type AccessLevel = 'Công khai' | 'Hạn chế';
const API_ACCESS_META: Record<string, { accessLevel: AccessLevel; csdl: string }> = {
  'SVC-HOTICH-001': { accessLevel: 'Hạn chế', csdl: 'CSDL Hộ tịch điện tử' },
  'SVC-THADS-002': { accessLevel: 'Hạn chế', csdl: 'CSDL Thi hành án dân sự' },
  'SVC-BPBD-003': { accessLevel: 'Hạn chế', csdl: 'CSDL Biện pháp bảo đảm' },
};
const OTHER_CSDL = 'Khác / Chưa xác định CSDL';
// Giới hạn khai thác mẫu (log 289) — dùng khi dịch vụ ở Thiết lập điều phối chưa lưu cấu hình giới hạn
const DEMO_ACCESS_LIMITS: Record<string, AccessLimit> = {
  'SVC-HOTICH-001': { ...DEFAULT_ACCESS_LIMIT, mode: 'window', windows: [{ from: '01:00', to: '07:00' }], cycle: 'monthly', interval: '1', monthDate: '1' },
};
// Số API hiển thị mỗi lô trong 1 nhóm CSDL (danh sách có thể tới hàng nghìn API)
const GROUP_PAGE_SIZE = 20;
const accessLevelOf = (api: any): AccessLevel => api?.accessLevel || API_ACCESS_META[api?.code]?.accessLevel || 'Hạn chế';
const csdlOf = (api: any): string => api?.csdl || API_ACCESS_META[api?.code]?.csdl || (api?.dataType ? `CSDL ${api.dataType}` : OTHER_CSDL);
const splitUnits = (v?: string) => (v || '').split(',').map(u => u.trim()).filter(Boolean);

// Dữ liệu mẫu bổ sung để thử lọc / nhóm theo CSDL (thêm 1 lần, không ghi đè dữ liệu đã có)
const API_SEED_KEY = 'provision_apis_seed_v2';
const EXTRA_SEED_APIS = [
  { id: 's4', code: 'SVC-HOTICH-004', name: 'API tra cứu trích lục khai sinh', endpoint: '/api/v1/hotich/khaisinh', method: 'GET', version: 'v1.0', status: 'Hoạt động', desc: 'Tra cứu trích lục khai sinh theo số định danh', dataType: 'Hộ tịch điện tử', csdl: 'CSDL Hộ tịch điện tử', accessLevel: 'Hạn chế', consumerUnit: '', receiverPoint: 'Nguyễn Văn A - 0987654321', time: '2026-11-02 09:00:00' },
  { id: 's5', code: 'SVC-HOTICH-005', name: 'API thống kê đăng ký hộ tịch theo tỉnh', endpoint: '/api/v1/hotich/thongke', method: 'GET', version: 'v1.1', status: 'Hoạt động', desc: 'Số liệu thống kê tổng hợp, không chứa dữ liệu cá nhân', dataType: 'Hộ tịch điện tử', csdl: 'CSDL Hộ tịch điện tử', accessLevel: 'Công khai', consumerUnit: '', receiverPoint: 'Nguyễn Văn A - 0987654321', time: '2026-11-03 10:00:00' },
  { id: 's6', code: 'SVC-THADS-006', name: 'API tra cứu danh sách người phải thi hành án', endpoint: '/api/v1/thads/nguoiphaithihanh', method: 'GET', version: 'v1.0', status: 'Hoạt động', desc: 'Tra cứu người phải thi hành án chưa có điều kiện thi hành', dataType: 'Thi hành án dân sự', csdl: 'CSDL Thi hành án dân sự', accessLevel: 'Hạn chế', consumerUnit: '', receiverPoint: 'Trần Thị B - 0912345678', time: '2026-11-05 08:30:00' },
  { id: 's7', code: 'SVC-BPBD-007', name: 'API thống kê giao dịch bảo đảm theo loại tài sản', endpoint: '/api/v1/bpbd/thongke', method: 'GET', version: 'v1.0', status: 'Hoạt động', desc: 'Thống kê số lượng đăng ký biện pháp bảo đảm', dataType: 'Biện pháp bảo đảm', csdl: 'CSDL Biện pháp bảo đảm', accessLevel: 'Công khai', consumerUnit: '', receiverPoint: 'Phạm Văn C - 0901234567', time: '2026-11-06 14:00:00' },
  { id: 's8', code: 'SVC-LLTP-008', name: 'API tra cứu phiếu lý lịch tư pháp', endpoint: '/api/v1/lltp/phieu', method: 'GET', version: 'v2.0', status: 'Hoạt động', desc: 'Tra cứu tình trạng cấp phiếu lý lịch tư pháp', dataType: 'Lý lịch tư pháp', csdl: 'CSDL Lý lịch tư pháp', accessLevel: 'Hạn chế', consumerUnit: 'Công an tỉnh Bắc Ninh', receiverPoint: 'Lê Văn D - 0934567890', time: '2026-11-08 09:15:00' },
  { id: 's9', code: 'SVC-LLTP-009', name: 'API xác minh tình trạng án tích', endpoint: '/api/v1/lltp/antich', method: 'POST', version: 'v1.0', status: 'Hoạt động', desc: 'Xác minh án tích phục vụ tuyển dụng', dataType: 'Lý lịch tư pháp', csdl: 'CSDL Lý lịch tư pháp', accessLevel: 'Hạn chế', consumerUnit: '', receiverPoint: 'Lê Văn D - 0934567890', time: '2026-11-09 10:20:00' },
  { id: 's10', code: 'SVC-CC-010', name: 'API danh mục tổ chức hành nghề công chứng', endpoint: '/api/v1/congchung/tochuc', method: 'GET', version: 'v1.0', status: 'Hoạt động', desc: 'Danh mục tổ chức hành nghề công chứng toàn quốc', dataType: 'Công chứng', csdl: 'CSDL Công chứng', accessLevel: 'Công khai', consumerUnit: '', receiverPoint: 'Phương Bùi - 0978123456', time: '2026-10-26 14:14:35' },
  { id: 's11', code: 'SVC-CC-011', name: 'API tra cứu giao dịch công chứng', endpoint: '/api/v1/congchung/giaodich', method: 'GET', version: 'v1.0', status: 'Hoạt động', desc: 'Tra cứu giao dịch đã công chứng', dataType: 'Công chứng', csdl: 'CSDL Công chứng', accessLevel: 'Hạn chế', consumerUnit: '', receiverPoint: 'Phương Bùi - 0978123456', time: '2026-10-26 14:14:41' },
  { id: 's12', code: 'SVC-CC-012', name: 'API danh sách công chứng viên', endpoint: '/api/v1/congchung/congchungvien', method: 'GET', version: 'v1.0', status: 'Hoạt động', desc: 'Danh sách công chứng viên đang hành nghề', dataType: 'Công chứng', csdl: 'CSDL Công chứng', accessLevel: 'Công khai', consumerUnit: '', receiverPoint: 'Phương Bùi - 0978123456', time: '2026-10-26 14:14:49' },
];

// Bộ API mẫu số lượng lớn (~3.000) để xem màn Phân quyền truy cập khi có hàng nghìn API (PM 14/12/2026)
const BULK_SEED_KEY = 'provision_apis_bulk_seed_v1';
const BULK_CSDL: { csdl: string; dataType: string; prefix: string; path: string; objects: string[] }[] = [
  { csdl: 'CSDL Hộ tịch điện tử', dataType: 'Hộ tịch điện tử', prefix: 'HOTICH', path: 'hotich', objects: ['khai sinh', 'khai tử', 'kết hôn', 'ly hôn', 'nhận cha mẹ con', 'thay đổi hộ tịch', 'xác nhận tình trạng hôn nhân', 'giám hộ', 'nuôi con nuôi', 'cải chính hộ tịch'] },
  { csdl: 'CSDL Lý lịch tư pháp', dataType: 'Lý lịch tư pháp', prefix: 'LLTP', path: 'lltp', objects: ['phiếu lý lịch tư pháp số 1', 'phiếu lý lịch tư pháp số 2', 'án tích', 'xóa án tích', 'cấm đảm nhiệm chức vụ', 'thông tin bản án', 'yêu cầu cấp phiếu', 'tình trạng hồ sơ'] },
  { csdl: 'CSDL Công chứng', dataType: 'Công chứng', prefix: 'CC', path: 'congchung', objects: ['hợp đồng công chứng', 'giao dịch công chứng', 'công chứng viên', 'tổ chức hành nghề công chứng', 'văn bản ngăn chặn', 'chứng thực bản sao', 'chứng thực chữ ký'] },
  { csdl: 'CSDL Thi hành án dân sự', dataType: 'Thi hành án dân sự', prefix: 'THADS', path: 'thads', objects: ['quyết định thi hành án', 'người phải thi hành án', 'tài sản kê biên', 'kết quả thi hành án', 'việc chưa có điều kiện thi hành', 'tiền thu hồi', 'bán đấu giá tài sản'] },
  { csdl: 'CSDL Biện pháp bảo đảm', dataType: 'Biện pháp bảo đảm', prefix: 'BPBD', path: 'bpbd', objects: ['đăng ký thế chấp', 'tài sản bảo đảm', 'xóa đăng ký', 'thay đổi nội dung đăng ký', 'văn bản thông báo xử lý tài sản', 'bên bảo đảm'] },
  { csdl: 'CSDL Quốc tịch', dataType: 'Quốc tịch', prefix: 'QT', path: 'quoctich', objects: ['hồ sơ nhập quốc tịch', 'hồ sơ thôi quốc tịch', 'trở lại quốc tịch', 'xác nhận có quốc tịch', 'xác nhận là người gốc Việt'] },
  { csdl: 'CSDL Văn bản quy phạm pháp luật', dataType: 'Văn bản pháp luật', prefix: 'VBPL', path: 'vbpl', objects: ['văn bản quy phạm pháp luật', 'văn bản hợp nhất', 'văn bản hết hiệu lực', 'điều khoản sửa đổi', 'cơ quan ban hành', 'lĩnh vực văn bản'] },
  { csdl: 'CSDL Trợ giúp pháp lý', dataType: 'Trợ giúp pháp lý', prefix: 'TGPL', path: 'tgpl', objects: ['vụ việc trợ giúp pháp lý', 'người được trợ giúp', 'trợ giúp viên', 'tổ chức tham gia trợ giúp', 'kết quả trợ giúp'] },
  { csdl: 'CSDL Luật sư', dataType: 'Luật sư', prefix: 'LS', path: 'luatsu', objects: ['chứng chỉ hành nghề luật sư', 'tổ chức hành nghề luật sư', 'luật sư nước ngoài', 'đoàn luật sư', 'thẻ luật sư'] },
  { csdl: 'CSDL Đấu giá tài sản', dataType: 'Đấu giá tài sản', prefix: 'DGTS', path: 'daugia', objects: ['thông báo đấu giá', 'kết quả đấu giá', 'đấu giá viên', 'tổ chức đấu giá', 'tài sản đấu giá'] },
];
const BULK_ACTIONS: { verb: string; slug: string; method: string; level: AccessLevel }[] = [
  { verb: 'API tra cứu', slug: 'search', method: 'GET', level: 'Hạn chế' },
  { verb: 'API xem chi tiết', slug: 'detail', method: 'GET', level: 'Hạn chế' },
  { verb: 'API đồng bộ', slug: 'sync', method: 'POST', level: 'Hạn chế' },
  { verb: 'API xác thực', slug: 'verify', method: 'POST', level: 'Hạn chế' },
  { verb: 'API thống kê', slug: 'stats', method: 'GET', level: 'Công khai' },
  { verb: 'API danh mục', slug: 'catalog', method: 'GET', level: 'Công khai' },
];
const BULK_SCOPES = ['toàn quốc', 'theo tỉnh', 'theo năm', 'theo đơn vị', 'theo số định danh', 'theo khoảng thời gian', 'theo trạng thái', 'theo mã hồ sơ', 'lịch sử thay đổi', 'phiên bản mở rộng', 'cho cổng dịch vụ công', 'cho ứng dụng di động'];
const BULK_UNITS = ['Công an tỉnh Bắc Ninh', 'Sở Tư pháp tỉnh Bắc Ninh', 'Sở Tài chính tỉnh Bắc Ninh', 'Bộ Kế hoạch và Đầu tư', 'Tòa án nhân dân tỉnh Bắc Ninh', 'Viện kiểm sát nhân dân tỉnh Bắc Ninh', 'Sở Nội vụ tỉnh Bắc Ninh', 'Bảo hiểm xã hội tỉnh Bắc Ninh'];
const buildBulkSeedApis = () => {
  const out: any[] = [];
  let n = 0;
  BULK_CSDL.forEach(c => {
    c.objects.forEach(obj => {
      BULK_ACTIONS.forEach(a => {
        BULK_SCOPES.forEach(scope => {
          n += 1;
          // Hạn chế: khoảng 1/3 chưa có đơn vị tiếp nhận → "Chưa phân quyền"
          const unit = a.level === 'Hạn chế' && n % 3 !== 0 ? BULK_UNITS[n % BULK_UNITS.length] : '';
          out.push({
            id: `bulk-${n}`,
            code: `SVC-${c.prefix}-${String(1000 + n)}`,
            name: `${a.verb} ${obj} ${scope}`,
            endpoint: `/api/v1/${c.path}/${a.slug}/${n}`,
            method: a.method,
            version: `v${1 + (n % 3)}.${n % 4}`,
            status: 'Hoạt động',
            desc: `${a.verb.replace('API ', '')} dữ liệu ${obj} (${scope})`,
            dataType: c.dataType,
            csdl: c.csdl,
            accessLevel: a.level,
            consumerUnit: unit,
            receiverPoint: 'Nguyễn Văn A - 0987654321',
            time: `2026-${String(1 + (n % 12)).padStart(2, '0')}-${String(1 + (n % 28)).padStart(2, '0')} 08:00:00`,
          });
        });
      });
    });
  });
  return out;
};

export function DataProvisionApiManagementPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const getInitialTab = () => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    if (tab === 'api_cung_cap' || tab === 'api_doi_soat' || tab === 'phan_quyen' || tab === 'danh_sach_tai_khoan' || tab === 'chieu_pham_vi') {
      return tab as 'api_cung_cap' | 'api_doi_soat' | 'phan_quyen' | 'danh_sach_tai_khoan' | 'chieu_pham_vi';
    }
    return 'api_cung_cap';
  };

  const [activeTab, setActiveTab] = useState<'api_cung_cap' | 'api_doi_soat' | 'phan_quyen' | 'danh_sach_tai_khoan' | 'chieu_pham_vi'>(getInitialTab);

  const handleTabChange = (tab: 'api_cung_cap' | 'api_doi_soat' | 'phan_quyen' | 'danh_sach_tai_khoan' | 'chieu_pham_vi') => {
    setActiveTab(tab);
    setSearchTerm('');
    setApplied(prev => ({ ...prev, searchTerm: '' }));
    setCurrentPage(1);
    const params = new URLSearchParams(location.search);
    params.set('tab', tab);
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab === 'api_cung_cap' || tab === 'api_doi_soat' || tab === 'phan_quyen' || tab === 'danh_sach_tai_khoan' || tab === 'chieu_pham_vi') {
      if (tab !== activeTab) {
        setActiveTab(tab);
      }
    }
  }, [location.search, activeTab]);

  const [searchTerm, setSearchTerm] = useState('');
  const [apiSearchTerm, setApiSearchTerm] = useState('');
  // Tab Phân quyền: lọc theo mức truy cập + tình trạng phân quyền, nhóm theo CSDL (log 288)
  const [accessLevelFilter, setAccessLevelFilter] = useState<AccessLevel | 'all'>('Hạn chế');
  const [grantFilter, setGrantFilter] = useState<'all' | 'none' | 'granted'>('all');
  const [groupLimits, setGroupLimits] = useState<Record<string, number>>({});
  const [toggledGroups, setToggledGroups] = useState<Record<string, boolean>>({});
  const [autoOpenSelected, setAutoOpenSelected] = useState(true);

  // Advanced Filter state
  const [showFilters, setShowFilters] = useState(false);
  const [filterMethod, setFilterMethod] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterVersion, setFilterVersion] = useState<string>('All');
  const [filterReconSchedule, setFilterReconSchedule] = useState<string>('All');
  const [filterReconApi, setFilterReconApi] = useState<string>('All');

  // Bộ điều kiện đã áp dụng — chỉ cập nhật khi bấm Tìm kiếm hoặc Enter (mục 5.19)
  const [applied, setApplied] = useState({
    searchTerm: '', filterMethod: 'All', filterStatus: 'All', filterVersion: 'All', filterReconSchedule: 'All', filterReconApi: 'All'
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const handleResetFilters = () => {
    setFilterMethod('All');
    setFilterStatus('All');
    setFilterVersion('All');
    setFilterReconSchedule('All');
    setFilterReconApi('All');
    setSearchTerm('');
    setApplied({ searchTerm: '', filterMethod: 'All', filterStatus: 'All', filterVersion: 'All', filterReconSchedule: 'All', filterReconApi: 'All' });
    setCurrentPage(1);
  };

  const runSearch = () => {
    setApplied({ searchTerm, filterMethod, filterStatus, filterVersion, filterReconSchedule, filterReconApi });
    setCurrentPage(1);
  };

  // Modals state
  const [showApiModal, setShowApiModal] = useState(false);
  const [selectedApi, setSelectedApi] = useState<any>(null);
  const [apiModalMode, setApiModalMode] = useState<'view' | 'edit'>('edit');

  const [showReconModal, setShowReconModal] = useState(false);
  const [selectedRecon, setSelectedRecon] = useState<any>(null);

  const [showAccessModal, setShowAccessModal] = useState(false);
  const [selectedApiForAccess, setSelectedApiForAccess] = useState<string>('API cung cấp dữ liệu Hộ tịch điện tử');

  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedApiForHistory, setSelectedApiForHistory] = useState<any>(null);

  const [showAccountModal, setShowAccountModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<any>(null);

  const [statusConfirmData, setStatusConfirmData] = useState<{
    id: string;
    type: 'api' | 'recon';
    action: 'kích hoạt' | 'tạm ngưng';
    currentStatus: string;
    name: string;
  } | null>(null);

  const [deleteConfirmApi, setDeleteConfirmApi] = useState<{ id: string; name: string } | null>(null);
  // Xác nhận thu hồi quyền / xóa tài khoản (thay window.confirm bằng ConfirmModal dùng chung)
  const [revokePermissionId, setRevokePermissionId] = useState<string | null>(null);
  // Sửa quyền: chỉ sửa thời hạn hiệu lực, đơn vị khóa (theo site dev — log 288)
  const [editPermission, setEditPermission] = useState<any | null>(null);
  const [deleteAccountId, setDeleteAccountId] = useState<string | null>(null);

  // Thông báo thành công (sonner)
  const triggerToast = (msg: string) => {
    toast.success(msg);
  };

  const [apis, setApis] = useState<any[]>(() => {
    const saved = localStorage.getItem('provision_apis');
    let data = saved ? JSON.parse(saved) : null;
    const defaultData = [
      { id: '1', code: 'SVC-HOTICH-001', name: 'API cung cấp dữ liệu Hộ tịch điện tử', endpoint: '/api/v1/hotich/search', method: 'GET', version: 'v1.2', status: 'Hoạt động', desc: 'Dịch vụ khai thác thông tin hộ tịch của công dân', dataType: 'Hộ tịch điện tử', consumerUnit: 'Bộ Kế hoạch và Đầu tư, Sở Tài chính tỉnh Bắc Ninh', receiverPoint: 'Nguyễn Văn A - 0987654321', time: '2026-05-24 08:00:00' },
      { id: '2', code: 'SVC-THADS-002', name: 'API đồng bộ dữ liệu thi hành án dân sự', endpoint: '/api/v1/thads/sync', method: 'POST', version: 'v2.0', status: 'Hoạt động', desc: 'Đồng bộ kết quả thi hành án dân sự tỉnh Bắc Ninh', dataType: 'Thi hành án dân sự', consumerUnit: 'Sở Tài chính tỉnh Bắc Ninh', receiverPoint: 'Trần Thị B - 0912345678', time: '2026-05-25 09:30:00' },
      { id: '3', code: 'SVC-BPBD-003', name: 'API đọc thông tin Biện pháp bảo đảm', endpoint: '/api/v1/bpbd/get', method: 'GET', version: 'v1.0', status: 'Hoạt động', desc: 'Đọc thông tin giao dịch bảo đảm', dataType: 'Biện pháp bảo đảm', consumerUnit: 'Sở Tư pháp tỉnh Bắc Ninh', receiverPoint: 'Phạm Văn C - 0901234567', time: '2026-05-25 14:15:00' }
    ];

    // Dịch vụ đã xóa ở Thiết lập điều phối thì không còn ở màn này (log 285)
    const deletedCodes: string[] = (() => { try { return JSON.parse(localStorage.getItem(DELETED_SERVICE_CODES_KEY) || '[]'); } catch { return []; } })();
    if (data && Array.isArray(data)) data = data.filter((a: any) => !deletedCodes.includes(a.code));
    // Bổ sung API mẫu cho tab Phân quyền truy cập (1 lần)
    if (!localStorage.getItem(API_SEED_KEY)) {
      localStorage.setItem(API_SEED_KEY, '1');
      const base: any[] = data && Array.isArray(data) ? data : defaultData;
      data = [...base, ...EXTRA_SEED_APIS.filter(s => !deletedCodes.includes(s.code) && !base.some((a: any) => a.code === s.code))];
      localStorage.setItem('provision_apis', JSON.stringify(data));
    }
    // Bổ sung bộ API mẫu số lượng lớn (1 lần) — xem màn khi có hàng nghìn API
    if (!localStorage.getItem(BULK_SEED_KEY)) {
      localStorage.setItem(BULK_SEED_KEY, '1');
      const base: any[] = data && Array.isArray(data) ? data : [...defaultData, ...EXTRA_SEED_APIS];
      const codes = new Set(base.map((a: any) => a.code));
      data = [...base, ...buildBulkSeedApis().filter(s => !deletedCodes.includes(s.code) && !codes.has(s.code))];
      localStorage.setItem('provision_apis', JSON.stringify(data));
    }
    if (data && Array.isArray(data)) {
      const hasMulti = data.some(item => item.consumerUnit && item.consumerUnit.includes(','));
      if (!hasMulti) {
        data = data.map(item => item.id === '1' ? { ...item, consumerUnit: 'Bộ Kế hoạch và Đầu tư, Sở Tài chính tỉnh Bắc Ninh' } : item);
        localStorage.setItem('provision_apis', JSON.stringify(data));
      }
      return data;
    }
    return defaultData.filter(a => !deletedCodes.includes(a.code));
  });

  useEffect(() => {
    localStorage.setItem('provision_apis', JSON.stringify(apis));
  }, [apis]);

  useEffect(() => {
    if (!selectedApiForAccess) return;
    const apiObj = apis.find(api => api.name === selectedApiForAccess);
    if (!apiObj || !apiObj.consumerUnit || accessLevelOf(apiObj) === 'Công khai') return;

    const defaultUnits = apiObj.consumerUnit.split(',').map((u: string) => u.trim()).filter(Boolean);

    // Auto fill missing permissions
    setPermissions(prev => {
      const missingPermissions: any[] = [];
      defaultUnits.forEach((unit: string) => {
        const exists = prev.some(p => p.apiName === selectedApiForAccess && p.organization === unit);
        if (!exists) {
          missingPermissions.push({
            id: 'p_auto_' + Math.random().toString(36).substr(2, 9),
            apiName: selectedApiForAccess,
            organization: unit,
            scopes: 'Đọc (GET)',
            ipWhitelist: 'Tất cả IP',
            validFrom: '2026-06-16',
            validTo: '2027-06-16',
            status: 'Hợp lệ'
          });
        }
      });
      if (missingPermissions.length > 0) {
        return [...prev, ...missingPermissions];
      }
      return prev;
    });

    // Auto fill missing accounts
    setAccounts(prev => {
      const missingAccounts: any[] = [];
      defaultUnits.forEach((unit: string) => {
        const exists = prev.some(a => a.apiName === selectedApiForAccess && a.organization === unit);
        if (!exists) {
          let prefix = 'org';
          if (unit.includes('Công an')) prefix = 'ca';
          else if (unit.includes('Y tế')) prefix = 'yte';
          else if (unit.includes('Tài chính')) prefix = 'tc';
          else if (unit.includes('Kế hoạch')) prefix = 'khdt';
          else if (unit.includes('Lao động')) prefix = 'sld';
          else if (unit.includes('Giáo dục')) prefix = 'sgd';
          else if (unit.includes('Thông tin')) prefix = 'stttt';
          
          const rand = Math.floor(10 + Math.random() * 90);
          const username = `${prefix}_bacninh_${rand}`;
          
          missingAccounts.push({
            id: 'acc_auto_' + Math.random().toString(36).substr(2, 9),
            username: username,
            apiName: selectedApiForAccess,
            organization: unit,
            clientId: 'client_' + Math.random().toString(36).substring(2, 10),
            status: 'Hoạt động',
            createdAt: '2026-06-16'
          });
        }
      });
      if (missingAccounts.length > 0) {
        return [...prev, ...missingAccounts];
      }
      return prev;
    });
  }, [selectedApiForAccess, apis]);

  const [recons, setRecons] = useState<any[]>([
    { id: '662', name: 'Đối soát tổng hợp danh mục dữ liệu dùng chung', targetSystem: 'Hệ thống đích (Các Bộ/Ngành)', schedule: 'Định kỳ (Hàng ngày) / Theo yêu cầu', linkedApi: 'Lấy danh sách Hộ tịch', status: 'active' },
    { id: '663', name: 'Đối soát cung cấp dữ liệu Hộ tịch điện tử', targetSystem: 'Hệ thống Bộ Tư pháp', schedule: 'Định kỳ (Hàng tuần) / Theo yêu cầu', linkedApi: 'Lấy danh sách Hộ tịch', status: 'active' },
    { id: '664', name: 'Đối soát cung cấp dữ liệu thi hành án dân sự', targetSystem: 'Hệ thống THADS', schedule: 'Định kỳ (Hàng ngày) / Theo yêu cầu', linkedApi: 'Đồng bộ dữ liệu THADS', status: 'active' },
    { id: '665', name: 'Đối soát cung cấp dữ liệu biện pháp bảo đảm', targetSystem: 'Cục Giao dịch bảo đảm', schedule: 'Theo yêu cầu', linkedApi: 'Đọc thông tin Biện pháp bảo đảm', status: 'inactive' }
  ]);

  const [permissions, setPermissions] = useState<any[]>(() => {
    const saved = localStorage.getItem('provision_permissions');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {}
    }
    return [
      { id: 'p1', apiName: 'API cung cấp dữ liệu Hộ tịch điện tử', organization: 'Công an tỉnh Bắc Ninh', scopes: 'Đọc (GET)', ipWhitelist: '192.168.12.100', validFrom: '2026-05-01', validTo: '2027-05-01', status: 'Hợp lệ' },
      { id: 'p2', apiName: 'API cung cấp dữ liệu Hộ tịch điện tử', organization: 'Sở Y tế tỉnh Bắc Ninh', scopes: 'Đọc (GET)', ipWhitelist: '10.20.30.45', validFrom: '2026-04-15', validTo: '2027-04-15', status: 'Hợp lệ' },
      { id: 'p3', apiName: 'API đồng bộ dữ liệu thi hành án dân sự', organization: 'Sở Tài chính tỉnh Bắc Ninh', scopes: 'Đọc (GET), Ghi (POST)', ipWhitelist: '172.16.8.99', validFrom: '2026-05-10', validTo: '2027-05-10', status: 'Hợp lệ' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('provision_permissions', JSON.stringify(permissions));
  }, [permissions]);

  const [accounts, setAccounts] = useState<any[]>(() => {
    const saved = localStorage.getItem('provision_accounts');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {}
    }
    return [
      { id: 'acc1', username: 'yte_bacninh_01', apiName: 'API cung cấp dữ liệu Hộ tịch điện tử', organization: 'Sở Y tế tỉnh Bắc Ninh', clientId: 'client_7a9b8c2d', status: 'Hoạt động', createdAt: '2026-05-15' },
      { id: 'acc2', username: 'ca_bacninh_01', apiName: 'API cung cấp dữ liệu Hộ tịch điện tử', organization: 'Công an tỉnh Bắc Ninh', clientId: 'client_3x9v2m1l', status: 'Hoạt động', createdAt: '2026-05-10' },
      { id: 'acc3', username: 'tc_bacninh_01', apiName: 'API đồng bộ dữ liệu thi hành án dân sự', organization: 'Sở Tài chính tỉnh Bắc Ninh', clientId: 'client_9k2m4n5b', status: 'Hoạt động', createdAt: '2026-05-12' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('provision_accounts', JSON.stringify(accounts));
  }, [accounts]);

  const [selectedUnitForAccount, setSelectedUnitForAccount] = useState<string>('Sở Y tế tỉnh Bắc Ninh');

  const [confirmRefreshAccountId, setConfirmRefreshAccountId] = useState<string | null>(null);
  const [newTokenResult, setNewTokenResult] = useState<{accountId: string, token: string} | null>(null);

  // Handlers
  const handleSaveApi = (data: any) => {
    if (selectedApi) {
      setApis(apis.map(item => item.id === selectedApi.id ? { ...item, ...data } : item));
      triggerToast('Cập nhật API cung cấp thành công!');
    } else {
      setApis([...apis, { ...data, id: (apis.length + 1).toString(), status: 'Hoạt động' }]);
      triggerToast('Thêm mới API cung cấp thành công!');
    }
  };

  const handleSaveRecon = (data: any) => {
    if (selectedRecon) {
      setRecons(recons.map(item => item.id === selectedRecon.id ? { ...item, ...data } : item));
      triggerToast('Cập nhật API đối soát thành công!');
    } else {
      setRecons([...recons, { ...data, id: (recons.length + 662).toString() }]);
      triggerToast('Tạo mới API đối soát thành công!');
    }
  };

  const handleSavePermission = (data: any) => {
    setPermissions([...permissions, { ...data, apiName: selectedApiForAccess }]);
    triggerToast(`Cấp quyền truy cập API cho ${data.organization} thành công!`);
  };

  const executeRefreshToken = (accountId: string) => {
    const newKey = 'client_' + Math.random().toString(36).substring(2, 10);
    setAccounts(accounts.map(a => a.id === accountId ? { ...a, clientId: newKey } : a));
    setConfirmRefreshAccountId(null);
    setNewTokenResult({ accountId, token: newKey });
    triggerToast('Đã làm mới App Key thành công!');
  };

  const handleToggleApiStatus = (id: string, currentStatus: string, name: string) => {
    const isTạmNgưng = currentStatus === 'Tạm ngưng';
    setStatusConfirmData({
      id,
      type: 'api',
      action: isTạmNgưng ? 'kích hoạt' : 'tạm ngưng',
      currentStatus,
      name
    });
  };

  const handleDeleteApi = (id: string, name: string) => {
    setDeleteConfirmApi({ id, name });
  };

  const confirmDeleteApi = (id: string) => {
    const updated = apis.filter(item => item.id !== id);
    setApis(updated);
    localStorage.setItem('provision_apis', JSON.stringify(updated));
    setDeleteConfirmApi(null);
    triggerToast('Đã xóa API thành công!');
  };

  const handleToggleReconStatus = (id: string, currentStatus: string, name: string) => {
    const isInactive = currentStatus === 'inactive';
    setStatusConfirmData({
      id,
      type: 'recon',
      action: isInactive ? 'kích hoạt' : 'tạm ngưng',
      currentStatus,
      name
    });
  };

  const handleUpdatePermission = (data: { validFrom: string; validTo: string }) => {
    if (!editPermission) return;
    setPermissions(permissions.map(p => p.id === editPermission.id ? { ...p, ...data } : p));
    triggerToast(`Cập nhật quyền truy cập của ${editPermission.organization} thành công!`);
  };

  const handleDeletePermission = (id: string) => {
    setRevokePermissionId(id);
  };

  const confirmRevokePermission = (id: string) => {
    setPermissions(permissions.filter(item => item.id !== id));
    triggerToast('Thu hồi quyền truy cập thành công!');
  };

  const confirmDeleteAccount = (id: string) => {
    setAccounts(accounts.filter(a => a.id !== id));
    triggerToast('Đã xóa tài khoản thành công!');
  };

  const appliedTerm = normalizeSearch(applied.searchTerm);
  const matchTerm = (...values: (string | undefined)[]) => appliedTerm === '' || values.some(v => normalizeSearch(v || '').includes(appliedTerm));

  const filteredApis = apis.filter(api => {
    const matchesSearch = matchTerm(api.name, api.endpoint, api.code);
    const matchesMethod = applied.filterMethod === 'All' || api.method === applied.filterMethod;
    const matchesStatus = applied.filterStatus === 'All' || api.status === applied.filterStatus;
    const matchesVersion = applied.filterVersion === 'All' || api.version === applied.filterVersion;
    return matchesSearch && matchesMethod && matchesStatus && matchesVersion;
  });

  const filteredRecons = recons.filter(recon => {
    const matchesSearch = matchTerm(recon.name, recon.targetSystem);
    const matchesStatus = applied.filterStatus === 'All' ||
      (applied.filterStatus === 'Hoạt động' && recon.status === 'active') ||
      (applied.filterStatus === 'Tạm ngưng' && recon.status === 'inactive');
    const matchesSchedule = applied.filterReconSchedule === 'All' ||
      (applied.filterReconSchedule === 'Hàng ngày' && recon.schedule.includes('Hàng ngày')) ||
      (applied.filterReconSchedule === 'Hàng tuần' && recon.schedule.includes('Hàng tuần')) ||
      (applied.filterReconSchedule === 'Theo yêu cầu' && recon.schedule.includes('Theo yêu cầu'));
    const matchesApi = applied.filterReconApi === 'All' || recon.linkedApi === applied.filterReconApi;
    return matchesSearch && matchesStatus && matchesSchedule && matchesApi;
  });

  const filteredPermissions = permissions.filter(p => {
    if (p.apiName !== selectedApiForAccess) return false;
    return matchTerm(p.organization, p.scopes);
  });

  const filteredAccounts = accounts.filter(acc => matchTerm(acc.username, acc.organization, acc.apiName));

  const paginatedApis = filteredApis.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const paginatedRecons = filteredRecons.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const paginatedPermissions = filteredPermissions.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const paginatedAccounts = filteredAccounts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const renderPagination = (totalItems: number) => (
    <Pagination
      className="border-t border-[#E2E8F0]"
      currentPage={currentPage}
      totalItems={totalItems}
      pageSize={itemsPerPage}
      onPageChange={setCurrentPage}
      onPageSizeChange={setItemsPerPage}
    />
  );

  // Khung modal tự dựng (createPortal, z-index 999999, không đóng khi bấm nền) — giao diện theo mục 5.4
  const MODAL_OVERLAY = 'fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-black/50 animate-in fade-in duration-200';
  const MODAL_BOX = 'bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200';
  const MODAL_HEADER = 'px-6 py-4 border-b border-[#E2E8F0] flex items-start gap-3';
  const MODAL_TITLE = 'flex-1 min-w-0 pt-2 text-[16px] font-semibold text-[#020817] leading-6';
  const MODAL_BODY = 'px-6 py-4 overflow-y-auto custom-scrollbar text-[13px] text-[#020817] leading-5';
  const MODAL_FOOTER = 'px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex justify-end gap-3';

  // Phạm vi áp dụng (log 261): giá trị lấy từ tài khoản, chỉ xem
  const scopeDims = useScopeDimensions();
  const scopeFieldMap = useServiceScopeMap();
  const selectedApiObj = apis.find(a => a.name === selectedApiForAccess);

  // Số đơn vị được cấp quyền của 1 API (quyền đã lưu ∪ đơn vị tiếp nhận khai báo ở API)
  // Tính sẵn 1 lần: tên API → tập đơn vị đã cấp quyền (tránh O(số API × số quyền) khi có hàng nghìn API)
  const grantedOrgsByApi = useMemo(() => {
    const m = new Map<string, Set<string>>();
    permissions.forEach(p => {
      if (!m.has(p.apiName)) m.set(p.apiName, new Set());
      m.get(p.apiName)!.add(p.organization);
    });
    return m;
  }, [permissions]);
  const grantCountOf = (api: any) => {
    if (accessLevelOf(api) === 'Công khai') return 0;
    const orgs = new Set<string>(grantedOrgsByApi.get(api.name) || []);
    splitUnits(api.consumerUnit).forEach(u => orgs.add(u));
    return orgs.size;
  };
  const isUngranted = (api: any) => accessLevelOf(api) === 'Hạn chế' && grantCountOf(api) === 0;
  const apiSearchNorm = normalizeSearch(apiSearchTerm);
  const searchedAccessApis = apis.filter(api => apiSearchNorm === '' || [api.name, api.code, csdlOf(api)].some(v => normalizeSearch(v || '').includes(apiSearchNorm)));
  const accessLevelCount = (lv: AccessLevel | 'all') => searchedAccessApis.filter(a => lv === 'all' || accessLevelOf(a) === lv).length;
  const restrictedApis = searchedAccessApis.filter(a => accessLevelOf(a) === 'Hạn chế');
  const ungrantedCount = restrictedApis.filter(isUngranted).length;
  // Lọc Chưa / Đã phân quyền áp dụng cho tab Hạn chế và Tất cả; API Công khai (không cần phân quyền) tính là Đã phân quyền (PM 16/12/2026)
  const grantFilterOn = accessLevelFilter !== 'Công khai';
  const filterNoneOn = grantFilterOn && grantFilter === 'none';
  const grantedCount = (accessLevelFilter === 'all' ? searchedAccessApis.length : restrictedApis.length) - ungrantedCount;
  const visibleAccessApis = searchedAccessApis.filter(api => {
    if (accessLevelFilter !== 'all' && accessLevelOf(api) !== accessLevelFilter) return false;
    if (grantFilterOn && grantFilter === 'none') return isUngranted(api);
    if (grantFilterOn && grantFilter === 'granted') return !isUngranted(api);
    return true;
  });
  const accessGroups = Object.entries(
    visibleAccessApis.reduce<Record<string, any[]>>((acc, api) => { (acc[csdlOf(api)] = acc[csdlOf(api)] || []).push(api); return acc; }, {})
  ).sort(([a], [b]) => (a === OTHER_CSDL ? 1 : b === OTHER_CSDL ? -1 : a.localeCompare(b, 'vi')));
  // Mặc định thu/mở nhóm CSDL (PM 14/12/2026):
  //  - Lần đầu vào: mở nhóm chứa API đang chọn
  //  - Bấm tab Hạn chế / Công khai / Tất cả hoặc lọc Chưa / Đã phân quyền: thu hết (tiêu đề nhóm đã có số lượng)
  //  - Đang tìm kiếm: mở các nhóm có kết quả
  //  - Người dùng bấm thu/mở 1 nhóm thì luôn theo thao tác đó
  const isGroupOpen = (csdl: string) => toggledGroups[csdl] ?? (apiSearchNorm !== '' || (autoOpenSelected && csdl === csdlOf(selectedApiObj)));
  // Đổi từ khóa / bộ lọc → bỏ trạng thái thu/mở cũ để áp lại mặc định
  useEffect(() => { setToggledGroups({}); }, [apiSearchNorm, accessLevelFilter, grantFilter]);
  // Số API hiển thị trong 1 nhóm: mặc định GROUP_PAGE_SIZE, luôn đủ để thấy API đang chọn
  const groupLimitOf = (csdl: string, groupApis: any[]) => {
    const selIdx = groupApis.findIndex(a => a.name === selectedApiForAccess);
    return Math.max(groupLimits[csdl] ?? GROUP_PAGE_SIZE, selIdx + 1);
  };
  const selectedIsPublic = accessLevelOf(selectedApiObj) === 'Công khai';
  // Giới hạn khai thác của API đang chọn: lấy từ dịch vụ ở Thiết lập điều phối (theo mã), nếu chưa có dùng mẫu
  const selectedAccessLimit: AccessLimit | null = (() => {
    const code = selectedApiObj?.code;
    if (!code) return null;
    const svc = loadProvisionServices().find((s: any) => s.code === code);
    if (svc?.accessLimit) return loadAccessLimit(svc);
    return DEMO_ACCESS_LIMITS[code] || null;
  })();
  const selectedHasLimit = hasAccessLimit(selectedAccessLimit);
  const selectedScopeFields = scopeFieldsOf(scopeFieldMap, selectedApiObj?.code, selectedApiForAccess);
  const renderAppliedScope = (perm: any) => {
    if (selectedScopeFields.length === 0) return <Badge label="Không lọc" variant="slate" />;
    const acc = accounts.find(a => a.organization === perm.organization && a.apiName === perm.apiName);
    const values = acc ? (acc.scopeValues ?? DEFAULT_ACCOUNT_SCOPES[acc.id] ?? {}) : {};
    return (
      <div className="flex flex-wrap gap-1 py-1">
        {selectedScopeFields.map(f => {
          const d = scopeDims.find(x => x.code === f.dimension);
          const v: string[] = values[f.dimension] || [];
          const name = d?.name ?? f.dimension;
          return v.length === 0
            ? <Badge key={f.dimension} label={`${name}: trống → 403`} variant="red" icon={<Ban className="w-3.5 h-3.5 shrink-0" />} />
            : <Badge key={f.dimension} label={`${name}: ${v.length > 2 ? `${v.length} giá trị` : v.map(x => scopeValueLabel(d, x)).join(', ')}`} variant="blue" />;
        })}
      </div>
    );
  };

  const tabs: { key: 'api_cung_cap' | 'api_doi_soat' | 'phan_quyen' | 'danh_sach_tai_khoan' | 'chieu_pham_vi'; label: string; icon: ReactNode }[] = [
    { key: 'api_cung_cap', label: 'API Cung cấp dữ liệu', icon: <Server className="w-4 h-4" /> },
    { key: 'api_doi_soat', label: 'API Đối soát dữ liệu', icon: <GitCompare className="w-4 h-4" /> },
    { key: 'phan_quyen', label: 'Phân quyền truy cập', icon: <Shield className="w-4 h-4" /> },
    { key: 'danh_sach_tai_khoan', label: 'Danh sách tài khoản', icon: <Users className="w-4 h-4" /> },
    { key: 'chieu_pham_vi', label: 'Danh mục chiều phạm vi', icon: <SlidersHorizontal className="w-4 h-4" /> },
  ];

  return (
    <div className="api-management-page-root">
      <div className="h-full flex flex-col bg-[#F8FAFC] min-h-screen animate-in fade-in duration-300">

        {/* Navigation Tabs (mục 5.9) */}
        <div className="bg-white border-b border-[#E2E8F0] px-6">
          <div className="flex">
            {tabs.map(t => (
              <button
                key={t.key}
                type="button"
                onClick={() => handleTabChange(t.key)}
                className={`${tabClass(activeTab === t.key)} whitespace-nowrap`}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Container */}
        <div className="flex-1 overflow-auto p-6">
          <div className="space-y-4">

            {/* Filters and Actions (mục 5.19) */}
            {activeTab !== 'phan_quyen' && activeTab !== 'chieu_pham_vi' && (
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 flex items-center gap-1.5">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        aria-label="Tìm kiếm"
                        placeholder={
                          activeTab === 'api_cung_cap'
                            ? "Tìm kiếm API cung cấp theo tên, mã hoặc endpoint..."
                            : activeTab === 'api_doi_soat'
                            ? "Tìm kiếm API đối soát theo tên hoặc hệ thống..."
                            : (activeTab as string) === 'phan_quyen'
                            ? "Tìm kiếm quyền truy cập theo đơn vị..."
                            : "Tìm kiếm tài khoản theo username hoặc đơn vị..."
                        }
                        className={SEARCH_INPUT_CLS}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') runSearch(); }}
                      />
                    </div>
                    <button
                      type="button"
                      aria-label="Tìm kiếm"
                      title="Tìm kiếm"
                      onClick={runSearch}
                      className={SEARCH_BTN_CLS}
                    >
                      <Search className="w-5 h-5" />
                    </button>
                    {(activeTab === 'api_cung_cap' || activeTab === 'api_doi_soat') && (
                      <button
                        type="button"
                        aria-label="Bộ lọc"
                        aria-expanded={showFilters}
                        onClick={() => setShowFilters(!showFilters)}
                        className={filterBtnClass(showFilters)}
                        title="Bộ lọc"
                      >
                        {showFilters ? <X className="w-5 h-5" /> : <Filter className="w-5 h-5" />}
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {activeTab === 'api_cung_cap' && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedApi(null);
                          setApiModalMode('edit');
                          setShowApiModal(true);
                        }}
                        className={`${BTN_PRIMARY} whitespace-nowrap`}
                        title="Tạo API Cung cấp mới"
                      >
                        <Plus className="w-4 h-4" />
                        Tạo API Cung cấp mới
                      </button>
                    )}
                    {activeTab === 'api_doi_soat' && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRecon(null);
                          setShowReconModal(true);
                        }}
                        className={`${BTN_PRIMARY} whitespace-nowrap`}
                        title="Tạo API Đối soát mới"
                      >
                        <Plus className="w-4 h-4" />
                        Tạo API Đối soát mới
                      </button>
                    )}

                    {activeTab === 'danh_sach_tai_khoan' && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedAccount(null);
                          setShowAccountModal(true);
                        }}
                        className={`${BTN_PRIMARY} whitespace-nowrap`}
                        title="Tạo tài khoản mới"
                      >
                        <Plus className="w-4 h-4" />
                        Tạo tài khoản mới
                      </button>
                    )}
                  </div>
                </div>

                {/* Row 2: Filters Panel — áp dụng khi bấm Tìm kiếm / Enter */}
                {showFilters && (activeTab === 'api_cung_cap' || activeTab === 'api_doi_soat') && (
                  <div className={`${FILTER_GRID_CLS} animate-in slide-in-from-top-2 duration-200`}>
                    {activeTab === 'api_cung_cap' && (
                      <>
                        <div>
                          <label className={FILTER_LABEL}>Phương thức kết nối</label>
                          <select
                            aria-label="Phương thức kết nối"
                            value={filterMethod}
                            onChange={(e) => setFilterMethod(e.target.value)}
                            className={`${INPUT_CLS} cursor-pointer`}
                          >
                            <option value="All">Tất cả phương thức</option>
                            <option value="GET">GET</option>
                            <option value="POST">POST</option>
                            <option value="PUT">PUT</option>
                            <option value="DELETE">DELETE</option>
                          </select>
                        </div>
                        <div>
                          <label className={FILTER_LABEL}>Trạng thái API</label>
                          <select
                            aria-label="Trạng thái API"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className={`${INPUT_CLS} cursor-pointer`}
                          >
                            <option value="All">Tất cả trạng thái</option>
                            <option value="Hoạt động">Hoạt động (Active)</option>
                            <option value="Tạm ngưng">Tạm ngưng (Inactive)</option>
                          </select>
                        </div>
                        <div>
                          <label className={FILTER_LABEL}>Phiên bản API</label>
                          <select
                            aria-label="Phiên bản API"
                            value={filterVersion}
                            onChange={(e) => setFilterVersion(e.target.value)}
                            className={`${INPUT_CLS} cursor-pointer`}
                          >
                            <option value="All">Tất cả phiên bản</option>
                            <option value="v1.0">v1.0</option>
                            <option value="v1.1">v1.1</option>
                            <option value="v1.2">v1.2</option>
                            <option value="v2.0">v2.0</option>
                          </select>
                        </div>
                      </>
                    )}
                    {activeTab === 'api_doi_soat' && (
                      <>
                        <div>
                          <label className={FILTER_LABEL}>Tần suất đối soát</label>
                          <select
                            aria-label="Tần suất đối soát"
                            value={filterReconSchedule}
                            onChange={(e) => setFilterReconSchedule(e.target.value)}
                            className={`${INPUT_CLS} cursor-pointer`}
                          >
                            <option value="All">Tất cả tần suất</option>
                            <option value="Hàng ngày">Hàng ngày (Daily)</option>
                            <option value="Hàng tuần">Hàng tuần (Weekly)</option>
                            <option value="Theo yêu cầu">Theo yêu cầu (On-demand)</option>
                          </select>
                        </div>
                        <div>
                          <label className={FILTER_LABEL}>Trạng thái đối soát</label>
                          <select
                            aria-label="Trạng thái đối soát"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className={`${INPUT_CLS} cursor-pointer`}
                          >
                            <option value="All">Tất cả trạng thái</option>
                            <option value="Hoạt động">Hoạt động (Active)</option>
                            <option value="Tạm ngưng">Tạm ngưng (Inactive)</option>
                          </select>
                        </div>
                        <div>
                          <label className={FILTER_LABEL}>API liên kết đối soát</label>
                          <select
                            aria-label="API liên kết đối soát"
                            value={filterReconApi}
                            onChange={(e) => setFilterReconApi(e.target.value)}
                            className={`${INPUT_CLS} cursor-pointer`}
                          >
                            <option value="All">Tất cả API liên kết</option>
                            <option value="Lấy danh sách Hộ tịch">Lấy danh sách Hộ tịch</option>
                            <option value="Đồng bộ dữ liệu THADS">Đồng bộ dữ liệu THADS</option>
                            <option value="Đọc thông tin Biện pháp bảo đảm">Đọc thông tin Biện pháp bảo đảm</option>
                          </select>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TAB 1: API CUNG CẤP DỮ LIỆU */}
            {activeTab === 'api_cung_cap' && (
              <div className={TABLE_WRAP}>
                <div className="overflow-x-auto">
                  <table className={TABLE_CLS}>
                    <thead className="bg-[#F8FAFC]">
                      <tr className="h-[42px]">
                        <th className={`${TH} min-w-[220px]`}>Mã / Tên API</th>
                        <th className={TH}>Phiên bản</th>
                        <th className={TH}>Loại dữ liệu chia sẻ</th>
                        <th className={TH}>Đầu mối tiếp nhận</th>
                        <th className={TH}>Thời gian</th>
                        <th className={`${TH} text-center`}>Tài liệu</th>
                        <th className={TH}>Trạng thái</th>
                        <th className={TH_ACTION}>Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedApis.length === 0 ? (
                        <tr>
                          <td colSpan={8} className={EMPTY_TD}>
                            Không tìm thấy API cung cấp dữ liệu nào.
                          </td>
                        </tr>
                      ) : (
                        paginatedApis.map(api => (
                          <tr key={api.id} className={TR}>
                            <td className={`${TD} max-w-[360px] leading-[18px]`}>
                              <TruncatedText text={api.name} />
                              <TruncatedText text={api.code || 'SVC-HOTICH-001'} className="text-[#64748B]" />
                            </td>
                            <td className={`${TD} whitespace-nowrap`}>{api.version}</td>
                            <td className={`${TD} max-w-[220px]`}>
                              <TruncatedText text={api.dataType || 'Hộ tịch điện tử'} />
                            </td>
                            <td className={`${TD} max-w-[220px]`}>
                              <TruncatedText text={api.receiverPoint || 'Nguyễn Văn A - 0987654321'} />
                            </td>
                            <td className={`${TD} whitespace-nowrap leading-[18px]`}>
                              <DateTimeCell value={api.time || '2026-05-24 08:00:00'} />
                            </td>
                            <td className={`${TD} text-center`}>
                              <RowIconAction
                                label="Xem Tài liệu Đặc tả kỹ thuật API (PDF)"
                                onClick={() => window.open(`/preview-api-docs?apiId=${api.code || 'SVC-HOTICH-001'}&apiUrl=https://api.dldc.gov.vn${api.endpoint}&consumerUnit=${encodeURIComponent(api.consumerUnit || 'Bộ Kế hoạch và Đầu tư')}`, '_blank')}
                              >
                                <FileText className="w-4 h-4" />
                              </RowIconAction>
                            </td>
                            <td className={TD}>
                              <Badge label={api.status} variant={api.status === 'Hoạt động' ? 'green' : 'slate'} />
                            </td>
                            <td className={TD_ACTION}>
                              {/* 5 thao tác → 2 icon (Xem chi tiết + Sửa) + menu ⋯ (mục 5.3.2) */}
                              <div className="inline-flex items-center justify-center gap-1">
                                <RowIconAction
                                  label="Xem chi tiết API"
                                  onClick={() => { setSelectedApi(api); setApiModalMode('view'); setShowApiModal(true); }}
                                >
                                  <Eye className="w-4 h-4" />
                                </RowIconAction>
                                <RowIconAction
                                  label="Sửa thông tin API"
                                  onClick={() => { setSelectedApi(api); setApiModalMode('edit'); setShowApiModal(true); }}
                                >
                                  <Edit className="w-4 h-4" />
                                </RowIconAction>
                                <DropdownMenu>
                                  <MoreActionsTrigger />
                                  <DropdownMenuContent align="end" className="w-56 rounded-lg border border-[#E2E8F0] bg-white shadow-lg p-1">
                                    <MenuAction
                                      icon={<History className="w-4 h-4" />}
                                      label="Xem lịch sử phiên bản"
                                      onSelect={() => { setSelectedApiForHistory(api); setShowHistoryModal(true); }}
                                    />
                                    <MenuAction
                                      icon={<Power className="w-4 h-4" />}
                                      label={api.status === 'Hoạt động' ? "Tạm ngưng API" : "Kích hoạt API"}
                                      onSelect={() => handleToggleApiStatus(api.id, api.status, api.name)}
                                    />
                                    <MenuAction
                                      icon={<Trash2 className="w-4 h-4" />}
                                      label="Xóa API"
                                      danger
                                      onSelect={() => handleDeleteApi(api.id, api.name)}
                                    />
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
                {renderPagination(filteredApis.length)}
              </div>
            )}

            {/* TAB 2: API ĐỐI SOÁT DỮ LIỆU */}
            {activeTab === 'api_doi_soat' && (
              <div className={TABLE_WRAP}>
                <div className="overflow-x-auto">
                  <table className={TABLE_CLS}>
                    <thead className="bg-[#F8FAFC]">
                      <tr className="h-[42px]">
                        <th className={TH}>Mã đối soát</th>
                        <th className={`${TH} min-w-[220px]`}>Tên tiến trình đối soát</th>
                        <th className={TH}>Hệ thống đối tác</th>
                        <th className={TH}>Tần suất đối soát</th>
                        <th className={TH}>API liên kết</th>
                        <th className={`${TH} text-center`}>Tài liệu</th>
                        <th className={TH}>Trạng thái</th>
                        <th className={TH_ACTION}>Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedRecons.length === 0 ? (
                        <tr>
                          <td colSpan={8} className={EMPTY_TD}>
                            Không tìm thấy API đối soát dữ liệu nào.
                          </td>
                        </tr>
                      ) : (
                        paginatedRecons.map(recon => (
                          <tr key={recon.id} className={TR}>
                            <td className={`${TD} whitespace-nowrap`}>UC-{recon.id}</td>
                            <td className={`${TD} max-w-[360px]`}>
                              <TruncatedText text={recon.name} />
                            </td>
                            <td className={`${TD} max-w-[220px]`}>
                              <TruncatedText text={recon.targetSystem} />
                            </td>
                            <td className={`${TD} max-w-[220px]`}>
                              <TruncatedText text={recon.schedule} />
                            </td>
                            <td className={`${TD} max-w-[220px]`}>
                              <TruncatedText text={recon.linkedApi} />
                            </td>
                            <td className={`${TD} text-center`}>
                              <RowIconAction
                                label="Xem Tài liệu Đặc tả kỹ thuật API (PDF)"
                                onClick={() => window.open(`/preview-api-docs?apiId=UC-${recon.id}&apiUrl=https://api.dldc.gov.vn/recon/${recon.id}`, '_blank')}
                              >
                                <FileText className="w-4 h-4" />
                              </RowIconAction>
                            </td>
                            <td className={TD}>
                              <Badge label={recon.status === 'active' ? 'Hoạt động' : 'Tạm ngưng'} variant={recon.status === 'active' ? 'green' : 'slate'} />
                            </td>
                            <td className={TD_ACTION}>
                              <div className="inline-flex items-center justify-center gap-1">
                                <RowIconAction
                                  label="Sửa thông tin đối soát"
                                  onClick={() => { setSelectedRecon(recon); setShowReconModal(true); }}
                                >
                                  <Edit className="w-4 h-4" />
                                </RowIconAction>
                                <RowIconAction
                                  label={recon.status === 'active' ? "Tạm ngưng tiến trình đối soát" : "Kích hoạt tiến trình đối soát"}
                                  onClick={() => handleToggleReconStatus(recon.id, recon.status, recon.name)}
                                >
                                  <Power className="w-4 h-4" />
                                </RowIconAction>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
                {renderPagination(filteredRecons.length)}
              </div>
            )}

            {/* TAB 3: PHÂN QUYỀN TRUY CẬP */}
            {activeTab === 'phan_quyen' && (
              <div className="grid lg:grid-cols-[360px_minmax(0,1fr)] gap-4 items-start">

                {/* Cột trái: Danh sách dịch vụ API dạng tab dọc — lọc mức truy cập / chưa phân quyền, nhóm theo CSDL (log 288) */}
                <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden lg:sticky lg:top-4">
                  <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between gap-2">
                    <h4 className="text-[14px] font-medium text-[#020817]">Danh sách dịch vụ API</h4>
                    <span className="text-[12px] text-[#64748B]">{visibleAccessApis.length} API</span>
                  </div>

                  <div className="p-3 space-y-2 border-b border-[#E2E8F0]">
                    {/* Tìm kiếm — lọc ngay khi gõ (tên, mã API, tên CSDL) */}
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8] pointer-events-none" />
                      <input
                        type="text"
                        aria-label="Tìm kiếm dịch vụ API"
                        placeholder="Tìm theo tên, mã API hoặc CSDL..."
                        className={`${INPUT_CLS} pl-9`}
                        value={apiSearchTerm}
                        onChange={(e) => setApiSearchTerm(e.target.value)}
                      />
                    </div>

                    {/* Mức truy cập */}
                    <div role="tablist" aria-label="Lọc theo mức truy cập" className="flex p-1 bg-[#F1F5F9] rounded-lg">
                      {([['Hạn chế', 'Hạn chế'], ['Công khai', 'Công khai'], ['all', 'Tất cả']] as const).map(([key, label]) => (
                        <button
                          key={key}
                          type="button"
                          role="tab"
                          aria-selected={accessLevelFilter === key}
                          onClick={() => { setAccessLevelFilter(key); setAutoOpenSelected(false); setToggledGroups({}); }}
                          className={`flex-1 h-8 rounded-md text-[13px] transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${accessLevelFilter === key ? 'bg-white text-[#155DFC] font-medium shadow-sm' : 'text-[#475569] hover:text-[#020817]'}`}
                        >
                          {label} <span className="text-[12px] text-[#64748B] font-normal">{accessLevelCount(key)}</span>
                        </button>
                      ))}
                    </div>

                    {/* Tình trạng phân quyền — chỉ áp dụng cho API Hạn chế */}
                    {grantFilterOn && (
                      <div className="flex flex-nowrap gap-1.5" aria-label="Lọc theo tình trạng phân quyền">
                        {([['none', 'Chưa phân quyền', ungrantedCount], ['granted', 'Đã phân quyền', grantedCount]] as const).map(([key, label, count]) => (
                          <button
                            key={key}
                            type="button"
                            aria-pressed={grantFilter === key}
                            title={grantFilter === key ? 'Bấm lần nữa để bỏ lọc' : undefined}
                            onClick={() => { setGrantFilter(grantFilter === key ? 'all' : key); setAutoOpenSelected(false); setToggledGroups({}); }}
                            className={`h-7 px-2.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border text-[12px] transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${grantFilter === key ? 'bg-[#EAF3FF] border-[#BFDBFE] text-[#155DFC] font-medium' : 'bg-white border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]'}`}
                          >
                            {key === 'none' && <span className="w-2 h-2 rounded-full bg-[#F59E0B]" aria-hidden="true" />}
                            {label}
                            <span className={key === 'none' && count > 0 ? 'text-[#D97706] font-medium' : 'text-[#64748B]'}>{count}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="p-2 custom-scrollbar overflow-y-auto max-h-[calc(100vh-340px)] min-h-[320px]">
                    {accessGroups.length === 0 ? (
                      <p className="py-10 text-center text-[13px] text-[#64748B]">Không có dịch vụ API phù hợp.</p>
                    ) : accessGroups.map(([csdl, groupApis]) => {
                      const open = isGroupOpen(csdl);
                      const groupUngranted = groupApis.filter(isUngranted).length;
                      return (
                        <div key={csdl} className="mb-1">
                          <button
                            type="button"
                            aria-expanded={open}
                            onClick={() => setToggledGroups(prev => ({ ...prev, [csdl]: !open }))}
                            className="w-full h-9 px-2 flex items-center gap-1.5 rounded-lg text-left hover:bg-[#F8FAFC] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                          >
                            {open ? <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" /> : <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />}
                            <Database className="w-4 h-4 text-[#64748B] shrink-0" />
                            <span className="flex-1 min-w-0"><TruncatedText text={csdl} className="text-[13px] font-semibold text-[#020817]" /></span>
                            {/* Số lượng nhóm (PM 16/12/2026):
                                - Không lọc: "● N" (cam, cùng ký hiệu chip Chưa phân quyền) + tổng API (xám), tooltip "N/Tổng API chưa phân quyền"
                                - Lọc Chưa phân quyền: chỉ "● N" màu cam; lọc Đã phân quyền: chỉ 1 số xám */}
                            {groupUngranted > 0 && !(grantFilterOn && grantFilter === 'granted') && (
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#D97706] shrink-0 tabular-nums" aria-label={`${groupUngranted} API chưa phân quyền`}>
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                                    {groupUngranted}
                                  </span>
                                </TooltipTrigger>
                                <TooltipContent side="top" sideOffset={4} className={TOOLTIP_CLS}>{filterNoneOn ? `${groupUngranted} API chưa phân quyền` : `${groupUngranted}/${groupApis.length} API chưa phân quyền`}</TooltipContent>
                              </Tooltip>
                            )}
                            {!filterNoneOn && <span className="min-w-[28px] text-right text-[12px] text-[#64748B] shrink-0 tabular-nums">{groupApis.length}</span>}
                          </button>
                          {open && (
                            <div className="mt-0.5 space-y-0.5 pl-3">
                              {groupApis.slice(0, groupLimitOf(csdl, groupApis)).map(api => {
                                const selected = selectedApiForAccess === api.name;
                                const isPublic = accessLevelOf(api) === 'Công khai';
                                const count = grantCountOf(api);
                                return (
                                  <button
                                    key={api.id}
                                    type="button"
                                    onClick={() => setSelectedApiForAccess(api.name)}
                                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${selected ? 'bg-[#EAF3FF] border-l-4 border-blue-600' : 'border-l-4 border-transparent hover:bg-[#F8FAFC]'}`}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="flex-1 min-w-0 flex items-center gap-1.5">
                                        {/* Chưa phân quyền: chấm cam nhỏ trước tên (cùng ký hiệu với chip lọc), chữ giữ màu thường (PM 14/12/2026) */}
                                        {!isPublic && count === 0 && (
                                          <Tooltip>
                                            <TooltipTrigger asChild>
                                              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" aria-label="Chưa phân quyền" />
                                            </TooltipTrigger>
                                            <TooltipContent side="top" sideOffset={4} className={TOOLTIP_CLS}>Chưa phân quyền</TooltipContent>
                                          </Tooltip>
                                        )}
                                        <span className="flex-1 min-w-0"><TruncatedText text={api.name} className={`text-[13px] ${selected ? 'text-[#155DFC] font-medium' : 'text-[#020817]'}`} /></span>
                                      </span>
                                      {/* Phiên bản đã hiện ở tiêu đề panel phải — không lặp lại trong danh sách (PM 14/12/2026) */}
                                    </div>
                                    <div className={`mt-0.5 flex items-center justify-between gap-2 text-[12px] ${!isPublic && count === 0 ? 'pl-3' : ''}`}>
                                      <span className="truncate text-[#64748B]">{api.code}</span>
                                      {/* Không hiện nhãn Công khai trong dòng — tab đã phân loại; danh sách chủ yếu để nhận biết API chưa phân quyền (PM 14/12/2026) */}
                                    </div>
                                  </button>
                                );
                              })}
                              {/* Nhóm nhiều API: hiển thị theo lô GROUP_PAGE_SIZE, bấm để xem thêm (tránh render hàng nghìn dòng) */}
                              {groupApis.length > groupLimitOf(csdl, groupApis) && (
                                <button
                                  type="button"
                                  onClick={() => setGroupLimits(prev => ({ ...prev, [csdl]: groupLimitOf(csdl, groupApis) + GROUP_PAGE_SIZE }))}
                                  className="w-full h-8 px-3 text-left text-[12px] text-[#155DFC] hover:underline cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
                                >
                                  Xem thêm {Math.min(GROUP_PAGE_SIZE, groupApis.length - groupLimitOf(csdl, groupApis))} API (còn {groupApis.length - groupLimitOf(csdl, groupApis)})
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Cột phải: Đơn vị được cấp quyền của API đang chọn */}
                <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
                  <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <span className="text-[13px] text-[#155DFC] font-medium block">API đang quản lý phân quyền</span>
                      <div className="mt-1 flex items-center gap-2 min-w-0">
                        <span className="text-[16px] font-medium text-[#020817] truncate">{selectedApiForAccess}</span>
                        {selectedApiObj && <span className="text-[12px] text-[#64748B] shrink-0">{selectedApiObj.version}</span>}
                        {selectedApiObj && <Badge label={accessLevelOf(selectedApiObj)} variant={selectedIsPublic ? 'green' : 'orange'} />}
                      </div>
                      {selectedApiObj && <span className="text-[12px] text-[#64748B] mt-0.5 block truncate">{selectedApiObj.code} · {csdlOf(selectedApiObj)}</span>}
                      {/* Giới hạn khai thác (cấu hình ở Thiết lập điều phối — log 289) */}
                      {selectedHasLimit && selectedAccessLimit && (
                        <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#475569]">
                          <Clock className="w-3.5 h-3.5 text-[#64748B]" aria-hidden="true" />
                          <span>Lịch khai thác: <b className="font-medium text-[#020817]">{describeCycle(selectedAccessLimit)}</b></span>
                          <span>Khung giờ: <b className="font-medium text-[#020817]">{describeWindows(selectedAccessLimit)}</b></span>
                        </span>
                      )}
                    </div>
                    {!selectedIsPublic && (
                      <button
                        type="button"
                        onClick={() => setShowAccessModal(true)}
                        className={`${BTN_PRIMARY} whitespace-nowrap shrink-0`}
                      >
                        <Plus className="w-4 h-4" />
                        Cấp quyền mới
                      </button>
                    )}
                  </div>

                  {selectedIsPublic ? (
                    <div className="p-4">
                      <div className="flex items-start gap-3 p-4 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] text-[13px] text-[#1E3A8A]">
                        <Info className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="font-medium">API công khai – không cần cấp quyền</p>
                          <p>Mọi tài khoản có API key hợp lệ đều gọi được API này. Muốn giới hạn đơn vị được khai thác, chuyển API sang mức <b>Hạn chế</b> tại Thiết lập điều phối dữ liệu.</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                  <div className="p-4">
                  {/* Cột bảng theo site dev: STT · Đơn vị · Phạm vi dữ liệu · Hiệu lực từ · Hiệu lực đến · Thao tác (log 288) */}
                  <div className={TABLE_WRAP}>
                    <div className="overflow-x-auto">
                      <table className={TABLE_CLS}>
                        <thead className="bg-[#F8FAFC]">
                          <tr className="h-[42px]">
                            <th className={`${TH.replace('text-left', 'text-center')} w-[60px]`}>STT</th>
                            <th className={`${TH.replace('text-left', 'text-center').replace('whitespace-nowrap', 'whitespace-normal')} min-w-[100px]`}>Đơn vị được cấp quyền</th>
                            <th className={`${TH.replace('text-left', 'text-center')}`}>Phạm vi dữ liệu</th>
                            <th className={`${TH.replace('text-left', 'text-center').replace('whitespace-nowrap', 'whitespace-normal')} w-[110px]`}>Thời hạn hiệu lực từ</th>
                            <th className={`${TH.replace('text-left', 'text-center').replace('whitespace-nowrap', 'whitespace-normal')} w-[110px]`}>Thời hạn hiệu lực đến</th>
                            <th className={TH_ACTION}>Thao tác</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paginatedPermissions.length === 0 ? (
                            <tr>
                              <td colSpan={6} className={EMPTY_TD}>
                                Không có dữ liệu
                              </td>
                            </tr>
                          ) : (
                            paginatedPermissions.map((perm, idx) => (
                              <tr key={perm.id} className={TR}>
                                <td className={`${TD} text-center`}>{(currentPage - 1) * itemsPerPage + idx + 1}</td>
                                <td className={`${TD} min-w-[100px]`}>{perm.organization}</td>
                                {/* Nhãn phạm vi được xuống dòng để bảng không tràn khi cột danh sách API rộng 360px */}
                                <td className={`${TD} text-center min-w-[180px] [&_span]:whitespace-normal`}>{renderAppliedScope(perm)}</td>
                                <td className={`${TD} text-center whitespace-nowrap`}>{isoToDisplayDate(perm.validFrom) || '-'}</td>
                                <td className={`${TD} text-center whitespace-nowrap`}>{isoToDisplayDate(perm.validTo) || '-'}</td>
                                <td className={TD_ACTION}>
                                  <div className="inline-flex items-center gap-1">
                                    <RowIconAction label="Sửa" onClick={() => setEditPermission(perm)}>
                                      <Edit className="w-4 h-4" />
                                    </RowIconAction>
                                    <RowIconAction label="Thu hồi quyền truy cập" onClick={() => handleDeletePermission(perm.id)}>
                                      <Trash2 className="w-4 h-4" />
                                    </RowIconAction>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                    {renderPagination(filteredPermissions.length)}
                  </div>
                  </div>
                  )}
                </div>

              </div>
            )}

            {/* TAB 5: DANH MỤC CHIỀU PHẠM VI (log 261) */}
            {activeTab === 'chieu_pham_vi' && <ScopeDimensionTab />}

            {/* TAB 4: DANH SÁCH TÀI KHOẢN */}
            {activeTab === 'danh_sach_tai_khoan' && (
              <div className={TABLE_WRAP}>
                <div className="overflow-x-auto">
                  <table className={TABLE_CLS}>
                    <thead className="bg-[#F8FAFC]">
                      <tr className="h-[42px]">
                        <th className={TH}>Tài khoản (Username)</th>
                        <th className={TH}>Đơn vị được cấp quyền</th>
                        <th className={TH}>Client ID / App Key</th>
                        <th className={TH}>Phạm vi dữ liệu</th>
                        <th className={TH}>Ngày tạo</th>
                        <th className={TH}>Trạng thái</th>
                        <th className={TH_ACTION}>Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedAccounts.length === 0 ? (
                        <tr>
                          <td colSpan={7} className={EMPTY_TD}>
                            Chưa có tài khoản nào được tạo.
                          </td>
                        </tr>
                      ) : (
                        paginatedAccounts.map(acc => (
                          <tr key={acc.id} className={TR}>
                            <td className={`${TD} whitespace-nowrap`}>
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-[#F1F5F9] flex items-center justify-center shrink-0">
                                  <KeyRound className="w-4 h-4 text-[#64748B]" />
                                </div>
                                <span>{acc.username}</span>
                              </div>
                            </td>
                            <td className={`${TD} max-w-[280px]`}>
                              <TruncatedText text={acc.organization} />
                            </td>
                            <td className={`${TD} whitespace-nowrap`}>{acc.clientId}</td>
                            <td className={`${TD} whitespace-nowrap`}>
                              <AccountScopeSummary value={acc.scopeValues ?? DEFAULT_ACCOUNT_SCOPES[acc.id]} />
                            </td>
                            <td className={`${TD} whitespace-nowrap leading-[18px]`}>
                              <DateTimeCell value={acc.createdAt} />
                            </td>
                            <td className={TD}>
                              <Badge
                                label={acc.status}
                                variant={acc.status === 'Hoạt động' ? 'green' : 'slate'}
                                icon={acc.status === 'Hoạt động' ? <Unlock className="w-3.5 h-3.5 shrink-0" /> : <Lock className="w-3.5 h-3.5 shrink-0" />}
                              />
                            </td>
                            <td className={TD_ACTION}>
                              {/* 4 thao tác → 2 icon (Chỉnh sửa + Làm mới App Key) + menu ⋯ (mục 5.3.2) */}
                              <div className="inline-flex items-center justify-center gap-1">
                                <RowIconAction
                                  label="Chỉnh sửa tài khoản"
                                  onClick={() => {
                                    setSelectedAccount(acc);
                                    setShowAccountModal(true);
                                  }}
                                >
                                  <Edit className="w-4 h-4" />
                                </RowIconAction>
                                <RowIconAction
                                  label="Làm mới App Key (Refresh Token)"
                                  onClick={() => setConfirmRefreshAccountId(acc.id)}
                                >
                                  <RefreshCw className="w-4 h-4" />
                                </RowIconAction>
                                <DropdownMenu>
                                  <MoreActionsTrigger />
                                  <DropdownMenuContent align="end" className="w-56 rounded-lg border border-[#E2E8F0] bg-white shadow-lg p-1">
                                    <MenuAction
                                      icon={acc.status === 'Hoạt động' ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                                      label={acc.status === 'Hoạt động' ? "Khóa tài khoản" : "Mở khóa tài khoản"}
                                      onSelect={() => {
                                        setAccounts(accounts.map(a => a.id === acc.id ? { ...a, status: a.status === 'Hoạt động' ? 'Đã khóa' : 'Hoạt động' } : a));
                                        triggerToast(acc.status === 'Hoạt động' ? 'Đã khóa tài khoản!' : 'Đã mở khóa tài khoản!');
                                      }}
                                    />
                                    <MenuAction
                                      icon={<Trash2 className="w-4 h-4" />}
                                      label="Xóa tài khoản"
                                      danger
                                      onSelect={() => setDeleteAccountId(acc.id)}
                                    />
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
                {renderPagination(filteredAccounts.length)}
              </div>
            )}

          </div>
        </div>
      </div>

      {/* API Provision Modal */}
      <ProvisionApiModal
        isOpen={showApiModal}
        onClose={() => setShowApiModal(false)}
        apiData={selectedApi}
        onSave={handleSaveApi}
        mode={apiModalMode}
      />

      {/* API Reconciliation Modal */}
      <ProvisionReconciliationApiModal
        isOpen={showReconModal}
        onClose={() => setShowReconModal(false)}
        apiData={selectedRecon}
        onSave={handleSaveRecon}
      />

      {/* Access Permission Modal */}
      <ProvisionAccessControlModal
        isOpen={!!editPermission}
        onClose={() => setEditPermission(null)}
        apiName={selectedApiForAccess}
        editPermission={editPermission}
        onUpdate={handleUpdatePermission}
      />

      <ProvisionAccessControlModal
        isOpen={showAccessModal}
        onClose={() => setShowAccessModal(false)}
        apiName={selectedApiForAccess}
        onSave={handleSavePermission}
        availableOrganizations={Array.from(new Set(accounts.map(a => a.organization)))}
        preConfiguredOrganizations={(() => {
          // Đơn vị đã có quyền (khai báo ở API + đã cấp trong bảng) → tích sẵn, khóa, tránh cấp trùng (PM 16/12/2026)
          const apiObj = apis.find(api => api.name === selectedApiForAccess);
          return Array.from(new Set([...splitUnits(apiObj?.consumerUnit), ...(grantedOrgsByApi.get(selectedApiForAccess) || [])]));
        })()}
      />

      {/* Version History Modal */}
      <ProvisionVersionHistoryModal
        isOpen={showHistoryModal}
        onClose={() => setShowHistoryModal(false)}
        apiData={selectedApiForHistory}
      />

      {/* Create Account Modal */}
      <ProvisionAccountModal
        isOpen={showAccountModal}
        onClose={() => setShowAccountModal(false)}
        organizations={Array.from(new Set([...accounts.map(a => a.organization), 'Bộ Kế hoạch và Đầu tư', 'Sở Tài chính tỉnh Bắc Ninh', 'Sở Tư pháp tỉnh Bắc Ninh', 'Sở Thông tin và Truyền thông tỉnh Bắc Ninh', 'Công an tỉnh Bắc Ninh', 'Sở Y tế tỉnh Bắc Ninh']))}
        accountData={selectedAccount}
        onSave={(data) => {
          if (selectedAccount) {
            setAccounts(accounts.map(a => a.id === selectedAccount.id ? { ...a, ...data } : a));
            triggerToast('Đã cập nhật tài khoản thành công!');
          } else {
            setAccounts([...accounts, { ...data, id: `acc_${Date.now()}`, status: 'Hoạt động', createdAt: new Date().toISOString().split('T')[0] }]);
            setSelectedUnitForAccount(data.organization);
            triggerToast('Đã tạo tài khoản mới thành công!');
          }
        }}
      />

      {/* Thu hồi quyền truy cập (trước đây dùng window.confirm) */}
      <ConfirmModal
        isOpen={!!revokePermissionId}
        onClose={() => setRevokePermissionId(null)}
        onConfirm={() => { if (revokePermissionId) confirmRevokePermission(revokePermissionId); }}
        title="Thu hồi quyền truy cập"
        subtitle=""
        message="Bạn có chắc chắn muốn thu hồi quyền truy cập này?"
        confirmText="Thu hồi"
        cancelText="Hủy bỏ"
        type="delete"
      />

      {/* Xóa tài khoản (trước đây dùng window.confirm) */}
      <ConfirmModal
        isOpen={!!deleteAccountId}
        onClose={() => setDeleteAccountId(null)}
        onConfirm={() => { if (deleteAccountId) confirmDeleteAccount(deleteAccountId); }}
        title="Xóa tài khoản"
        subtitle=""
        message="Bạn có chắc chắn muốn xóa tài khoản này? Thao tác này không thể hoàn tác."
        confirmText="Xóa tài khoản"
        cancelText="Hủy bỏ"
        type="delete"
      />

      {/* Confirm Refresh Token Modal */}
      {confirmRefreshAccountId && createPortal(
        <div style={{ zIndex: 999999 }} className={MODAL_OVERLAY}>
          <div className={MODAL_BOX}>
            <div className={MODAL_HEADER}>
              <div className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-[#FFF7ED] text-[#D97706]">
                <RefreshCw className="w-5 h-5" />
              </div>
              <h3 className={MODAL_TITLE}>Xác nhận làm mới App Key</h3>
              <button type="button" onClick={() => setConfirmRefreshAccountId(null)} className={BTN_GHOST_ICON} aria-label="Đóng" title="Đóng">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className={MODAL_BODY}>
              <p>
                Bạn có chắc chắn muốn làm mới App Key cho tài khoản này? <br/><br/>
                <strong className="font-medium text-[#DC2626]">Lưu ý quan trọng:</strong> App Key cũ sẽ bị vô hiệu hóa ngay lập tức. Các hệ thống đối tác đang sử dụng Key cũ sẽ không thể gọi API được nữa cho đến khi được cập nhật Key mới.
              </p>
            </div>
            <div className={MODAL_FOOTER}>
              <button
                type="button"
                onClick={() => setConfirmRefreshAccountId(null)}
                className={BTN_CANCEL}
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={() => executeRefreshToken(confirmRefreshAccountId)}
                className={BTN_PRIMARY}
              >
                Xác nhận Làm mới
              </button>
            </div>
          </div>
        </div>
      , document.body)}

      {/* New Token Result Modal */}
      {newTokenResult && createPortal(
        <div style={{ zIndex: 999999 }} className={MODAL_OVERLAY}>
          <div className={MODAL_BOX}>
            <div className={MODAL_HEADER}>
              <div className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-[#F0FDF4] text-[#16A34A]">
                <KeyRound className="w-5 h-5" />
              </div>
              <h3 className={MODAL_TITLE}>Làm mới thành công</h3>
              <button type="button" onClick={() => setNewTokenResult(null)} className={BTN_GHOST_ICON} aria-label="Đóng" title="Đóng">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className={`${MODAL_BODY} space-y-4`}>
              <p>
                App Key mới đã được khởi tạo. Vui lòng sao chép và lưu trữ an toàn vì nó sẽ không được hiển thị đầy đủ ở các màn hình khác.
              </p>
              <div className="flex items-center gap-2 p-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                <span className="flex-1 text-[13px] text-[#020817] break-all">{newTokenResult.token}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(newTokenResult.token);
                    triggerToast('Đã sao chép App Key!');
                  }}
                  className={`${BTN_GHOST_ICON} shrink-0 text-[#0891B2] hover:bg-[#ECFEFF]`}
                  aria-label="Sao chép"
                  title="Sao chép"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className={MODAL_FOOTER}>
              <button
                type="button"
                onClick={() => setNewTokenResult(null)}
                className={BTN_PRIMARY}
              >
                Đã lưu & Đóng
              </button>
            </div>
          </div>
        </div>
      , document.body)}

      {statusConfirmData && createPortal(
        <div style={{ zIndex: 999999 }} className={MODAL_OVERLAY}>
          <div className={MODAL_BOX}>
            <div className={MODAL_HEADER}>
              <div className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-[#EAF3FF] text-[#155DFC]">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className={MODAL_TITLE}>
                Xác nhận {statusConfirmData.action} {statusConfirmData.type === 'api' ? 'API' : 'tiến trình đối soát'}
              </h3>
              <button type="button" onClick={() => setStatusConfirmData(null)} className={BTN_GHOST_ICON} aria-label="Đóng" title="Đóng">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className={MODAL_BODY}>
              Bạn có chắc chắn muốn <span className="font-medium">{statusConfirmData.action}</span> {statusConfirmData.type === 'api' ? 'API cung cấp' : 'tiến trình đối soát'}:
              <span className="font-medium text-blue-600 block mt-2">{statusConfirmData.name}</span>
              <div className="mt-4">
                {statusConfirmData.action === 'tạm ngưng' ? (
                  <span className="text-[#DC2626]">Lưu ý: Hệ thống đối tác sẽ không thể kết nối hoặc đối soát thông tin qua dịch vụ này cho đến khi được kích hoạt lại.</span>
                ) : (
                  <span className="text-[#64748B]">Dịch vụ này sẽ quay trở lại trạng thái Hoạt động bình thường.</span>
                )}
              </div>
            </div>
            <div className={MODAL_FOOTER}>
              <button
                type="button"
                onClick={() => setStatusConfirmData(null)}
                className={BTN_CANCEL}
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={() => {
                  const { id, type, action, currentStatus } = statusConfirmData;
                  if (type === 'api') {
                    const isTạmNgưng = currentStatus === 'Tạm ngưng';
                    const newStatus = isTạmNgưng ? 'Hoạt động' : 'Tạm ngưng';
                    setApis(apis.map(item => item.id === id ? { ...item, status: newStatus } : item));
                    triggerToast(`Đã ${action} API thành công!`);
                  } else {
                    const isInactive = currentStatus === 'inactive';
                    const newStatus = isInactive ? 'active' : 'inactive';
                    setRecons(recons.map(item => item.id === id ? { ...item, status: newStatus } : item));
                    triggerToast(`Đã ${action} tiến trình đối soát thành công!`);
                  }
                  setStatusConfirmData(null);
                }}
                className={BTN_PRIMARY}
              >
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      , document.body)}

      {deleteConfirmApi && createPortal(
        <div style={{ zIndex: 999999 }} className={MODAL_OVERLAY}>
          <div className={MODAL_BOX}>
            <div className={MODAL_HEADER}>
              <div className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-[#FEF2F2] text-[#DC2626]">
                <Trash2 className="w-5 h-5" />
              </div>
              <h3 className={MODAL_TITLE}>Xác nhận xóa API</h3>
              <button
                type="button"
                onClick={() => setDeleteConfirmApi(null)}
                className={BTN_GHOST_ICON}
                aria-label="Đóng"
                title="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className={MODAL_BODY}>
              Bạn có chắc chắn muốn xóa API:
              <span className="font-medium text-blue-600 block mt-2">{deleteConfirmApi.name}</span>
              <div className="mt-4 flex items-start gap-2 p-3 bg-[#FFF7ED] border border-[#FED7AA] rounded-lg">
                <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                <span className="text-[13px] text-[#020817]">Cảnh báo: Xóa API sẽ đồng thời xóa tất cả quyền truy cập đã cấp cho API này. Thao tác này không thể hoàn tác.</span>
              </div>
            </div>
            <div className={MODAL_FOOTER}>
              <button
                type="button"
                onClick={() => setDeleteConfirmApi(null)}
                className={BTN_CANCEL}
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={() => confirmDeleteApi(deleteConfirmApi.id)}
                className={BTN_DESTRUCTIVE}
              >
                Xóa API
              </button>
            </div>
          </div>
        </div>
      , document.body)}
    </div>
  );
}
