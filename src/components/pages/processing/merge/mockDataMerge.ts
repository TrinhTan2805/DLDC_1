// Dữ liệu mẫu riêng cho chức năng Hợp nhất dữ liệu (tailieu/docs/thiet_ke_hop_nhat_du_lieu.md).
// Không sửa mock dùng chung của các màn khác; CSDL đích chỉ đọc từ mockTargetDatabases.

export type SourceGroup = 'Trong ngành' | 'Ngoài ngành';
// Trạng thái dịch vụ: Hoạt động / Ngưng hoạt động (bật tắt ở menu ⋯) / Bản nháp
export type MergeStatus = 'active' | 'inactive' | 'draft';
// Mỗi cấu hình chỉ 1 loại kết hợp: Join (nối thông tin) hoặc Union (gộp dòng)
export type CombineType = 'join' | 'union';
export type JoinType = 'left' | 'inner' | 'full';
export type OneToManyRule = 'latest' | 'concat' | 'error';
export type JoinOperator = '=' | '<>' | '>' | '>=' | '<' | '<=';
export type KeyNormalize = 'none' | 'trim' | 'trim_upper' | 'digits';
export type FilterOperator = '=' | '<>' | '>' | '>=' | '<' | '<=' | 'contains' | 'in' | 'is_null' | 'not_null';
// Cách lấy giá trị cho 1 cột đích
export type ValueMode = 'column' | 'priority' | 'fixed';
export type TargetKeyMode = 'auto' | 'column';
export type DuplicateRule = 'keep_old' | 'latest'; // khi trùng khóa chính: Giữ dòng cũ / Cập nhật theo dòng mới nhất

// Trạng thái dữ liệu của dịch vụ thu thập – cùng nhãn với màn Thiết lập thu thập
export type CollectDataStatus = 'DATA_UPDATED' | 'DATA_UPDATE_FAILED' | 'PROCESSING' | 'EMPTY';
export const COLLECT_DATA_STATUS_LABEL: Record<CollectDataStatus, string> = {
  DATA_UPDATED: 'Cập nhật thành công', DATA_UPDATE_FAILED: 'Lỗi cập nhật', PROCESSING: 'Đang xử lý', EMPTY: 'Rỗng',
};

export interface MergeSourceField {
  name: string;
  type: string;
}

// Bộ dữ liệu thu thập gốc của từng nguồn
export interface MergeSourceDataset {
  id: string;
  name: string;
  sourceDb: string;
  group: SourceGroup;
  records: number;
  processedAt: string | null; // lần thu thập gần nhất; null = chưa có dữ liệu thu thập
  directTarget?: string; // đang ghi trực tiếp vào một bảng đích khác
  serviceName: string; // dịch vụ thu thập của bảng (màn Thiết lập thu thập)
  dataStatus: CollectDataStatus; // trạng thái dữ liệu của dịch vụ thu thập
  keyFields?: string[]; // khóa chính của bộ dữ liệu nguồn — căn cứ cập nhật; không có thì người dùng phải chỉ định
  fields: MergeSourceField[];
}

export interface MergeTargetColumn {
  name: string;
  type: string;
  isKey?: boolean; // khóa chính: luôn không trống, không trùng
  nullable?: boolean; // cho phép trống; không cho phép mà kết quả trống → không ghi dòng
}

export interface MergeTargetTable {
  dbId: string;
  name: string;
  description: string;
  columns: MergeTargetColumn[];
}

// Tham chiếu 1 cột: `${toán hạng}::${tên cột}`; toán hạng = mã bộ dữ liệu, hoặc `union` (cột kết quả gộp của Union)
export type ColumnRef = string;
export const colRef = (operand: string, field: string): ColumnRef => `${operand}::${field}`;
export const splitRef = (ref: ColumnRef) => {
  const i = ref.lastIndexOf('::');
  return i < 0 ? { operand: '', field: ref } : { operand: ref.slice(0, i), field: ref.slice(i + 2) };
};
export const UNION_OPERAND = 'union';

// Điều kiện ghép (ON) của 1 bảng nối: cột bảng phía trên = cột bảng nối, hoặc cột = giá trị (VD BHXH.TRANG_THAI = 1)
export interface OnCondition {
  left: ColumnRef;
  operator: JoinOperator;
  rightKind: 'column' | 'value';
  right: ColumnRef;
  value: string;
  normalize: KeyNormalize; // chuẩn hóa 2 vế trước khi so sánh (cột = cột)
}
// Điều kiện lọc (WHERE): 1 bộ chung, lọc trên kết quả kết hợp
export interface WhereCondition {
  field: ColumnRef;
  operator: FilterOperator;
  value: string;
}
// Sắp xếp kết quả (ORDER BY)
export type SortDir = 'asc' | 'desc';
export interface OrderByItem {
  field: ColumnRef;
  dir: SortDir;
}
export const SORT_DIR_LABEL: Record<SortDir, string> = { asc: 'Tăng dần (ASC)', desc: 'Giảm dần (DESC)' };
// Join: mỗi bảng nối thêm vào bảng chính là 1 dòng
export interface JoinStep {
  id: string;
  type: JoinType;
  table: string; // bộ dữ liệu nối thêm
  conditions: OnCondition[];
  oneToMany: OneToManyRule;
}
// Union: 1 cột kết quả lấy từ cột tương ứng của từng nguồn (để trống = NULL)
export interface UnionColumn {
  name: string;
  refs: Record<string, string>; // mã bộ dữ liệu → tên trường
}
// Ánh xạ 1 cột đích: theo cột / theo độ ưu tiên (lấy cột đầu tiên có dữ liệu) / giá trị cố định
export interface ColumnMapping {
  mode: ValueMode;
  columns: ColumnRef[];
  value: string;
}

// Quy tắc xử lý riêng của từng nguồn trong cấu hình hợp nhất: áp lên dữ liệu thu thập gốc,
// độc lập với chức năng Xử lý dữ liệu cũ (vốn xử lý xong là ghi thẳng vào bảng đích)
export type RuleGroup = 'clean' | 'standardize' | 'transform';
export type SourceRuleKind = 'format' | 'validity' | 'replace' | 'dedup' | 'reference' | 'convert';
export interface SourceRule {
  id: string;
  kind: SourceRuleKind;
  field: string;
  operator?: string; // format: kiểu định dạng · validity / replace: điều kiện · reference: danh mục · convert: kiểu dữ liệu
  value?: string; // validity: giá trị · replace: giá trị nguồn · reference: giá trị mặc định · convert: định dạng
  replaceWith?: string; // replace: giá trị thay thế
  action?: string; // format / validity / reference: xử lý ngoại lệ
  // Khử trùng trước khi hợp nhất: các bản ghi cùng giá trị các trường khóa → sắp xếp theo sorts, giữ bản ghi đứng đầu
  keyFields?: string[];
  sorts?: { field: string; dir: SortDir }[];
  editing?: boolean; // đang thêm / sửa, chưa bấm "Lưu quy tắc" (giống màn Xử lý dữ liệu)
}

export interface MergeSourceRef {
  datasetId: string;
  keyFields?: string[]; // trường khóa người dùng chỉ định khi bộ dữ liệu nguồn không có khóa chính
  rules?: SourceRule[];
}

export interface MergeConfig {
  id: string;
  code: string;
  name: string;
  description: string;
  status: MergeStatus; // trạng thái dịch vụ
  dataStatus: CollectDataStatus; // trạng thái dữ liệu bảng đích của cấu hình
  targetDbId: string;
  targetTable: string;
  newTableColumns?: MergeTargetColumn[]; // cấu trúc bảng tạo mới
  sources: MergeSourceRef[];
  combineType: CombineType;
  baseTable: string; // Join: bảng chính – mỗi dòng bảng chính tạo 1 dòng kết quả
  joins: JoinStep[]; // Join: các bảng nối thêm theo thứ tự
  unionAll: boolean; // Union: true = giữ tất cả dòng, false = bỏ dòng trùng hoàn toàn
  unionColumns: UnionColumn[]; // Union: ghép cột
  filters: WhereCondition[]; // điều kiện lọc chung (Union: lọc trên kết quả sau khi gộp)
  sourceFilters: Record<string, WhereCondition[]>; // Union: điều kiện lọc riêng từng bảng, áp trước khi gộp
  orderBy: OrderByItem[]; // sắp xếp kết quả (ORDER BY)
  selectColumns: ColumnRef[]; // Join: cột lấy ra (SELECT) – chỉ các cột này sang bước Bảng đích & ánh xạ
  mappings: Record<string, ColumnMapping>; // theo tên cột đích
  // Khóa chính bảng đích: tự động hoặc lấy theo 1 cột kết quả. Căn cứ cập nhật vẫn là khóa từng nguồn (DIP_RefId).
  targetKey: { mode: TargetKeyMode; column: ColumnRef };
  duplicateRule: DuplicateRule; // khi trùng khóa chính (chỉ khi khóa lấy theo cột)
  duplicateTimeColumn: ColumnRef; // luật "mới nhất": cột thời gian của dữ liệu
  sourcePriority: string[]; // luật "ưu tiên theo nguồn"
  dataCount: number; // số bản ghi cấu hình đã ghi vào bảng đích; > 0 thì phải xóa dữ liệu trước khi chỉnh sửa / xóa cấu hình
  schedule: string;
  createdBy: string;
  createdAt: string;
  lastRun?: { at: string; result: RunResult };
}

// Hoạt động trên dữ liệu bảng đích – cùng bộ nút với màn Xử lý dữ liệu
export type RunActivity = 'convert' | 'clear';
// Trạng thái xử lý của 1 lần chạy: Bỏ qua = đến lịch nhưng không thực hiện (nguồn không có dữ liệu mới / cấu hình ngưng hoạt động)
export type RunResult = 'success' | 'failed' | 'skipped';

export interface MergeRunLog {
  id: string; // mã yêu cầu
  configId: string;
  activity: RunActivity;
  createdAt: string; // thời gian khởi tạo yêu cầu
  startedAt: string;
  endedAt: string;
  duration: string;
  result: RunResult;
  errorCode?: string;
  clearedRecords?: number; // Xóa dữ liệu: số bản ghi đã xóa
  // Theo từng nguồn: số bản ghi thu thập (bảng nguồn có lúc chạy) và số bản ghi đã xử lý (sau quy tắc Xử lý nguồn, đưa vào hợp nhất)
  perSource: { datasetId: string; collected: number; processed: number }[];
  merged?: number; // số bản ghi đã hợp nhất (kết quả Join / Union ghi vào bảng đích)
  createdBy: string;
}

export const MERGE_STATUS_LABEL: Record<MergeStatus, string> = {
  active: 'Hoạt động',
  inactive: 'Ngưng hoạt động',
  draft: 'Bản nháp',
};
export const MERGE_STATUS_VARIANT: Record<MergeStatus, string> = { active: 'green', inactive: 'slate', draft: 'slate' };
export const RUN_RESULT_LABEL: Record<RunResult, string> = { success: 'Thành công', failed: 'Thất bại', skipped: 'Bỏ qua' };
export const RUN_ACTIVITY_LABEL: Record<RunActivity, string> = { convert: 'Chuyển đổi dữ liệu', clear: 'Xóa dữ liệu' };
export const RUN_ACTIVITY_VARIANT: Record<RunActivity, string> = { convert: 'emerald', clear: 'red' };
export const RUN_RESULT_VARIANT: Record<RunResult, string> = { success: 'emerald', failed: 'red', skipped: 'slate' };

export const COMBINE_LABEL: Record<CombineType, 'JOIN' | 'UNION'> = { join: 'JOIN', union: 'UNION' };
export const COMBINE_TITLE: Record<CombineType, string> = { join: 'Join – nối thông tin', union: 'Union – gộp dòng' };
export const COMBINE_DESC: Record<CombineType, string> = {
  join: 'Ghép các bảng theo điều kiện, mỗi dòng có thêm cột từ bảng khác',
  union: 'Xếp dòng các bảng cùng loại vào chung một bảng',
};
export const JOIN_TYPE_LABEL: Record<JoinType, string> = { left: 'Left Join', inner: 'Inner Join', full: 'Full Join' };
export const JOIN_TYPE_DESC: Record<JoinType, string> = {
  left: 'giữ toàn bộ dòng phía trên',
  inner: 'chỉ giữ dòng khớp',
  full: 'giữ toàn bộ 2 phía',
};
export const unionLabel = (all: boolean) => (all ? 'Union All' : 'Union');
export const ONE_TO_MANY_LABEL: Record<OneToManyRule, string> = {
  latest: 'Lấy bản ghi cập nhật mới nhất',
  concat: 'Nối các giá trị (phân cách bằng dấu ;)',
  error: 'Báo lỗi, không ghép',
};
export const JOIN_OPERATORS: JoinOperator[] = ['=', '<>', '>', '>=', '<', '<='];
export const NORMALIZE_LABEL: Record<KeyNormalize, string> = {
  none: 'Giữ nguyên',
  trim: 'Bỏ khoảng trắng đầu/cuối',
  trim_upper: 'Bỏ khoảng trắng + chữ hoa',
  digits: 'Chỉ giữ chữ số',
};
export const FILTER_OPERATOR_LABEL: Record<FilterOperator, string> = {
  '=': 'Bằng (=)', '<>': 'Khác (<>)', '>': 'Lớn hơn (>)', '>=': 'Lớn hơn hoặc bằng (>=)', '<': 'Nhỏ hơn (<)', '<=': 'Nhỏ hơn hoặc bằng (<=)',
  contains: 'Chứa', in: 'Thuộc danh sách (IN)', is_null: 'Rỗng', not_null: 'Không rỗng',
};
export const filterNeedsValue = (op: FilterOperator) => op !== 'is_null' && op !== 'not_null';
export const VALUE_MODE_LABEL: Record<ValueMode, string> = { column: 'Theo cột', priority: 'Theo độ ưu tiên', fixed: 'Giá trị cố định' };
export const DUPLICATE_RULE_LABEL: Record<DuplicateRule, string> = {
  keep_old: 'Giữ dòng cũ',
  latest: 'Cập nhật theo dòng mới nhất',
};

export const mergeSourceDatasets: MergeSourceDataset[] = [
  {
    id: 'ds-khaisinh-htdt', name: 'Khai sinh', sourceDb: 'CSDL Hộ tịch điện tử', group: 'Trong ngành', records: 8120, processedAt: '27/10/2026 14:18',
    serviceName: 'Thu thập hồ sơ đăng ký khai sinh từ Hệ thống hộ tịch điện tử', dataStatus: 'DATA_UPDATED',
    keyFields: ['SO_DANG_KY'],
    fields: [
      { name: 'SO_DANG_KY', type: 'VARCHAR(20)' }, { name: 'SO_DINH_DANH', type: 'VARCHAR(12)' }, { name: 'HO_TEN', type: 'NVARCHAR(200)' }, { name: 'NGAY_SINH', type: 'DATE' },
      { name: 'GIOI_TINH', type: 'NUMBER(1)' }, { name: 'NOI_SINH', type: 'NVARCHAR(500)' }, { name: 'DAN_TOC', type: 'VARCHAR(20)' },
      { name: 'HO_TEN_CHA', type: 'NVARCHAR(200)' }, { name: 'HO_TEN_ME', type: 'NVARCHAR(200)' }, { name: 'NGAY_DANG_KY', type: 'DATE' },
    ],
  },
  {
    id: 'ds-khaisinh-tinh', name: 'Khai sinh (hệ thống tỉnh)', sourceDb: 'CSDL Hộ tịch cấp tỉnh', group: 'Trong ngành', records: 3460, processedAt: '27/10/2026 13:05',
    serviceName: 'Thu thập hồ sơ khai sinh từ Hệ thống hộ tịch cấp tỉnh', dataStatus: 'DATA_UPDATED',
    keyFields: ['ID'],
    fields: [
      { name: 'ID', type: 'NUMBER(10)' }, { name: 'MA_DINH_DANH', type: 'VARCHAR(12)' }, { name: 'HOTEN', type: 'NVARCHAR(255)' }, { name: 'NGAYSINH', type: 'DATE' },
      { name: 'GIOITINH', type: 'VARCHAR(10)' }, { name: 'NOISINH', type: 'NVARCHAR(500)' }, { name: 'DANTOC', type: 'VARCHAR(20)' },
      { name: 'NGAYDANGKY', type: 'DATE' },
    ],
  },
  {
    id: 'ds-kethon-htdt', name: 'Kết hôn', sourceDb: 'CSDL Hộ tịch điện tử', group: 'Trong ngành', records: 3400, processedAt: '25/10/2026 09:40',
    serviceName: 'Thu thập hồ sơ đăng ký kết hôn từ Hệ thống hộ tịch điện tử', dataStatus: 'PROCESSING',
    keyFields: ['SO_DANG_KY'],
    fields: [
      { name: 'SO_DANG_KY', type: 'VARCHAR(20)' }, { name: 'SO_DINH_DANH_CHONG', type: 'VARCHAR(12)' }, { name: 'SO_DINH_DANH_VO', type: 'VARCHAR(12)' }, { name: 'NGAY_DANG_KY', type: 'DATE' },
      { name: 'NOI_DANG_KY', type: 'NVARCHAR(500)' },
    ],
  },
  {
    id: 'ds-khaitu-htdt', name: 'Khai tử', sourceDb: 'CSDL Hộ tịch điện tử', group: 'Trong ngành', records: 0, processedAt: null,
    serviceName: 'Thu thập hồ sơ đăng ký khai tử', dataStatus: 'EMPTY',
    fields: [{ name: 'SO_DINH_DANH', type: 'VARCHAR(12)' }, { name: 'NGAY_CHET', type: 'DATE' }, { name: 'NOI_CHET', type: 'NVARCHAR(500)' }],
  },
  {
    id: 'ds-congdan-dancu', name: 'Công dân', sourceDb: 'CSDL Quốc gia về Dân cư', group: 'Ngoài ngành', records: 12450, processedAt: '27/10/2026 15:02',
    serviceName: 'Thu thập thông tin công dân từ CSDL Quốc gia về Dân cư', dataStatus: 'DATA_UPDATED',
    keyFields: ['ID_CD'],
    fields: [
      { name: 'ID_CD', type: 'NUMBER(10)' }, { name: 'SO_CCCD', type: 'VARCHAR(12)' }, { name: 'HO_TEN', type: 'NVARCHAR(200)' }, { name: 'NGAY_SINH', type: 'DATE' },
      { name: 'GIOI_TINH', type: 'NUMBER(1)' }, { name: 'DIA_CHI_THUONG_TRU', type: 'NVARCHAR(500)' }, { name: 'QUE_QUAN', type: 'NVARCHAR(500)' },
    ],
  },
  {
    id: 'ds-bhxh', name: 'Người tham gia BHXH', sourceDb: 'CSDL Bảo hiểm xã hội', group: 'Ngoài ngành', records: 11980, processedAt: '26/10/2026 22:10',
    serviceName: 'Thu thập thông tin người tham gia BHXH từ CSDL Bảo hiểm xã hội', dataStatus: 'DATA_UPDATE_FAILED',
    keyFields: ['MA_HO_SO'],
    fields: [
      { name: 'MA_HO_SO', type: 'VARCHAR(10)' }, { name: 'CCCD', type: 'VARCHAR(12)' }, { name: 'MA_SO_BHXH', type: 'VARCHAR(10)' }, { name: 'HO_TEN', type: 'NVARCHAR(200)' },
      { name: 'NOI_DANG_KY_KCB', type: 'NVARCHAR(300)' }, { name: 'TRANG_THAI', type: 'NUMBER(1)' }, { name: 'NGAY_CAP_NHAT', type: 'DATE' },
    ],
  },
  {
    id: 'ds-nguoicocong', name: 'Người có công', sourceDb: 'CSDL Người có công', group: 'Ngoài ngành', records: 2310, processedAt: '24/10/2026 08:30',
    serviceName: 'Thu thập dữ liệu người có công với cách mạng', dataStatus: 'DATA_UPDATED',
    directTarget: 'CSDL Kho DLDC · DIP_NGUOI_CO_CONG',
    keyFields: ['MA_HO_SO'],
    fields: [{ name: 'MA_HO_SO', type: 'VARCHAR(12)' }, { name: 'SO_CCCD', type: 'VARCHAR(12)' }, { name: 'DIEN_CHINH_SACH', type: 'NVARCHAR(200)' }, { name: 'MUC_TRO_CAP', type: 'NUMBER(12)' }],
  },
];

export const mergeTargetTables: MergeTargetTable[] = [
  {
    dbId: '1', name: 'HS_KHAI_SINH', description: 'Hồ sơ khai sinh',
    columns: [
      { name: 'MA_SO_DINH_DANH', type: 'VARCHAR2(12)', isKey: true }, { name: 'HO_TEN', type: 'NVARCHAR2(255)' }, { name: 'NGAY_SINH', type: 'DATE' },
      { name: 'GIOI_TINH', type: 'VARCHAR2(10)', nullable: true }, { name: 'NOI_SINH', type: 'NVARCHAR2(500)', nullable: true }, { name: 'DAN_TOC', type: 'VARCHAR2(20)', nullable: true },
      { name: 'HO_TEN_CHA', type: 'NVARCHAR2(200)', nullable: true }, { name: 'HO_TEN_ME', type: 'NVARCHAR2(200)', nullable: true }, { name: 'NGAY_DANG_KY', type: 'DATE' },
    ],
  },
  {
    dbId: '1', name: 'DIP_PERSON', description: 'Thông tin cá nhân',
    columns: [
      { name: 'ID', type: 'NUMBER(18)', isKey: true }, { name: 'CCCD', type: 'VARCHAR2(12)' }, { name: 'HO_TEN', type: 'NVARCHAR2(200)' }, { name: 'NGAY_SINH', type: 'DATE', nullable: true },
      { name: 'GIOI_TINH', type: 'NUMBER(1)', nullable: true }, { name: 'DIA_CHI', type: 'NVARCHAR2(500)', nullable: true }, { name: 'NOI_SINH', type: 'NVARCHAR2(500)', nullable: true },
      { name: 'MA_SO_BHXH', type: 'VARCHAR2(10)', nullable: true }, { name: 'NOI_KCB', type: 'NVARCHAR2(300)', nullable: true },
    ],
  },
  {
    dbId: '2', name: 'FACT_DAN_CU', description: 'Bảng phân tích dân cư',
    columns: [
      { name: 'ID', type: 'NUMBER(18)', isKey: true }, { name: 'CCCD', type: 'VARCHAR2(12)' }, { name: 'HO_TEN', type: 'NVARCHAR2(200)' }, { name: 'NGAY_SINH', type: 'DATE', nullable: true },
      { name: 'DIEN_CHINH_SACH', type: 'NVARCHAR2(200)' },
    ],
  },
];

// Cột kỹ thuật hệ thống tự thêm vào bảng đích của cấu hình hợp nhất (mục 7.2 tài liệu thiết kế)
export const TECH_COLUMNS = [
  { name: 'DIP_SourceId', note: 'Nguồn của bản ghi' },
  { name: 'DIP_RefId', note: 'Khóa bản ghi nguồn tạo ra dòng – căn cứ cập nhật' },
  { name: 'DIP_SourceRefs', note: 'Khóa các bản ghi nguồn khác đã ghép vào dòng' },
  { name: 'DIP_Hash', note: 'Phát hiện thay đổi' },
  { name: 'DIP_UpdatedAt', note: 'Thời điểm ghi / sửa' },
];

const cd = 'ds-congdan-dancu';
const ks = 'ds-khaisinh-htdt';
const kst = 'ds-khaisinh-tinh';
const bh = 'ds-bhxh';
const ncc = 'ds-nguoicocong';
const col = (field: string, operand: string): ColumnMapping => ({ mode: 'column', columns: [colRef(operand, field)], value: '' });

export const initialMergeConfigs: MergeConfig[] = [
  {
    id: 'mc-1', code: 'HN_KHAI_SINH', name: 'Hợp nhất hồ sơ khai sinh toàn quốc',
    description: 'Gộp khai sinh từ CSDL Hộ tịch điện tử và hệ thống hộ tịch cấp tỉnh vào một bảng.',
    status: 'active', dataStatus: 'DATA_UPDATED', targetDbId: '1', targetTable: 'HS_KHAI_SINH',
    sources: [
      {
        datasetId: ks,
        rules: [{ id: 'r-ksh-1', kind: 'replace', field: 'DAN_TOC', operator: 'Rỗng (thiếu dữ liệu)', value: '', replaceWith: 'Kinh' }],
      },
      {
        datasetId: kst,
        rules: [
          { id: 'r-kst-1', kind: 'format', field: 'MA_DINH_DANH', operator: 'Đúng định dạng CCCD', action: 'Loại bỏ bản ghi lỗi' },
          { id: 'r-kst-2', kind: 'reference', field: 'GIOITINH', operator: 'Danh mục Giới tính', action: 'Gán giá trị mặc định', value: 'Khác' },
          { id: 'r-kst-3', kind: 'convert', field: 'HOTEN', operator: 'Chuỗi ký tự', value: 'VIẾT HOA' },
          { id: 'r-kst-4', kind: 'dedup', field: '', keyFields: ['HOTEN', 'NGAYSINH'], sorts: [{ field: 'NGAYDANGKY', dir: 'desc' }] },
        ],
      },
    ],
    combineType: 'union', baseTable: '', joins: [], unionAll: true, selectColumns: [],
    unionColumns: [
      { name: 'MA_SO_DINH_DANH', refs: { [ks]: 'SO_DINH_DANH', [kst]: 'MA_DINH_DANH' } },
      { name: 'HO_TEN', refs: { [ks]: 'HO_TEN', [kst]: 'HOTEN' } },
      { name: 'NGAY_SINH', refs: { [ks]: 'NGAY_SINH', [kst]: 'NGAYSINH' } },
      { name: 'GIOI_TINH', refs: { [ks]: 'GIOI_TINH', [kst]: 'GIOITINH' } },
      { name: 'NOI_SINH', refs: { [ks]: 'NOI_SINH', [kst]: 'NOISINH' } },
      { name: 'DAN_TOC', refs: { [ks]: 'DAN_TOC', [kst]: 'DANTOC' } },
      { name: 'HO_TEN_CHA', refs: { [ks]: 'HO_TEN_CHA', [kst]: '' } },
      { name: 'HO_TEN_ME', refs: { [ks]: 'HO_TEN_ME', [kst]: '' } },
      { name: 'NGAY_DANG_KY', refs: { [ks]: 'NGAY_DANG_KY', [kst]: 'NGAYDANGKY' } },
    ],
    filters: [{ field: colRef(UNION_OPERAND, 'NGAY_DANG_KY'), operator: '>=', value: '01/01/2016' }],
    sourceFilters: { [kst]: [{ field: colRef(kst, 'MA_DINH_DANH'), operator: 'not_null', value: '' }] },
    orderBy: [{ field: colRef(UNION_OPERAND, 'NGAY_DANG_KY'), dir: 'desc' }],
    mappings: {
      HO_TEN: col('HO_TEN', UNION_OPERAND), NGAY_SINH: col('NGAY_SINH', UNION_OPERAND), GIOI_TINH: col('GIOI_TINH', UNION_OPERAND), NOI_SINH: col('NOI_SINH', UNION_OPERAND),
      DAN_TOC: col('DAN_TOC', UNION_OPERAND), HO_TEN_CHA: col('HO_TEN_CHA', UNION_OPERAND), HO_TEN_ME: col('HO_TEN_ME', UNION_OPERAND), NGAY_DANG_KY: col('NGAY_DANG_KY', UNION_OPERAND),
    },
    targetKey: { mode: 'column', column: colRef(UNION_OPERAND, 'MA_SO_DINH_DANH') },
    duplicateRule: 'latest', duplicateTimeColumn: colRef(UNION_OPERAND, 'NGAY_DANG_KY'), sourcePriority: [],
    dataCount: 11406,
    schedule: 'Hàng ngày 01:00', createdBy: 'Nguyễn Văn A', createdAt: '20/10/2026 09:15',
    lastRun: { at: '28/10/2026 01:00', result: 'success' },
  },
  {
    id: 'mc-2', code: 'HN_CONG_DAN', name: 'Hợp nhất thông tin công dân',
    description: 'Ghép thông tin công dân với khai sinh và bảo hiểm xã hội theo số CCCD.',
    status: 'active', dataStatus: 'DATA_UPDATED', targetDbId: '1', targetTable: 'DIP_PERSON',
    sources: [
      {
        datasetId: cd,
        rules: [
          { id: 'r-cd-1', kind: 'format', field: 'SO_CCCD', operator: 'Đúng định dạng CCCD', action: 'Loại bỏ bản ghi lỗi' },
          { id: 'r-cd-2', kind: 'dedup', field: '', keyFields: ['SO_CCCD'], sorts: [{ field: 'ID_CD', dir: 'desc' }] },
        ],
      },
      { datasetId: ks },
      { datasetId: bh, rules: [{ id: 'r-bh-1', kind: 'convert', field: 'NOI_DANG_KY_KCB', operator: 'Chuỗi ký tự', value: 'Bỏ khoảng trắng thừa' }] },
    ],
    combineType: 'join', baseTable: cd, unionAll: true, unionColumns: [],
    selectColumns: [
      colRef(cd, 'ID_CD'), colRef(cd, 'SO_CCCD'), colRef(cd, 'HO_TEN'), colRef(cd, 'NGAY_SINH'), colRef(cd, 'GIOI_TINH'), colRef(cd, 'DIA_CHI_THUONG_TRU'),
      colRef(ks, 'HO_TEN'), colRef(ks, 'NGAY_SINH'), colRef(ks, 'NOI_SINH'), colRef(bh, 'HO_TEN'), colRef(bh, 'MA_SO_BHXH'), colRef(bh, 'NOI_DANG_KY_KCB'),
    ],
    joins: [
      {
        id: 'j1', type: 'left', table: ks, oneToMany: 'latest',
        conditions: [{ left: colRef(cd, 'SO_CCCD'), operator: '=', rightKind: 'column', right: colRef(ks, 'SO_DINH_DANH'), value: '', normalize: 'trim' }],
      },
      {
        id: 'j2', type: 'left', table: bh, oneToMany: 'latest',
        conditions: [
          { left: colRef(cd, 'SO_CCCD'), operator: '=', rightKind: 'column', right: colRef(bh, 'CCCD'), value: '', normalize: 'trim' },
          { left: colRef(bh, 'TRANG_THAI'), operator: '=', rightKind: 'value', right: '', value: '1', normalize: 'none' },
        ],
      },
    ],
    filters: [{ field: colRef(cd, 'SO_CCCD'), operator: 'not_null', value: '' }],
    sourceFilters: {}, orderBy: [{ field: colRef(cd, 'HO_TEN'), dir: 'asc' }],
    mappings: {
      CCCD: col('SO_CCCD', cd),
      HO_TEN: { mode: 'priority', columns: [colRef(cd, 'HO_TEN'), colRef(bh, 'HO_TEN'), colRef(ks, 'HO_TEN')], value: '' },
      NGAY_SINH: { mode: 'priority', columns: [colRef(cd, 'NGAY_SINH'), colRef(ks, 'NGAY_SINH')], value: '' },
      GIOI_TINH: col('GIOI_TINH', cd), DIA_CHI: col('DIA_CHI_THUONG_TRU', cd), NOI_SINH: col('NOI_SINH', ks),
      MA_SO_BHXH: col('MA_SO_BHXH', bh), NOI_KCB: col('NOI_DANG_KY_KCB', bh),
    },
    targetKey: { mode: 'column', column: colRef(cd, 'ID_CD') },
    duplicateRule: 'keep_old', duplicateTimeColumn: '', sourcePriority: [],
    dataCount: 12450,
    schedule: 'Sau khi nguồn cập nhật', createdBy: 'Trần Thị Bình', createdAt: '22/10/2026 14:40',
    lastRun: { at: '27/10/2026 15:20', result: 'success' },
  },
  {
    id: 'mc-3', code: 'HN_CHINH_SACH', name: 'Phân tích dân cư hưởng chính sách',
    description: 'Ghép công dân với dữ liệu người có công phục vụ báo cáo.',
    status: 'inactive', dataStatus: 'DATA_UPDATE_FAILED', targetDbId: '2', targetTable: 'FACT_DAN_CU',
    sources: [{ datasetId: cd }, { datasetId: ncc }],
    combineType: 'join', baseTable: cd, unionAll: true, unionColumns: [], filters: [], sourceFilters: {}, orderBy: [],
    selectColumns: [colRef(cd, 'SO_CCCD'), colRef(cd, 'HO_TEN'), colRef(cd, 'NGAY_SINH'), colRef(ncc, 'DIEN_CHINH_SACH')],
    joins: [
      {
        id: 'j1', type: 'inner', table: ncc, oneToMany: 'concat',
        conditions: [{ left: colRef(cd, 'SO_CCCD'), operator: '=', rightKind: 'column', right: colRef(ncc, 'SO_CCCD'), value: '', normalize: 'trim' }],
      },
    ],
    mappings: {
      CCCD: col('SO_CCCD', cd), HO_TEN: col('HO_TEN', cd), NGAY_SINH: col('NGAY_SINH', cd), DIEN_CHINH_SACH: col('DIEN_CHINH_SACH', ncc),
    },
    targetKey: { mode: 'auto', column: '' },
    duplicateRule: 'keep_old', duplicateTimeColumn: '', sourcePriority: [],
    dataCount: 0,
    schedule: 'Hàng tuần (Chủ nhật 02:00)', createdBy: 'Lê Minh Châu', createdAt: '24/10/2026 10:05',
    lastRun: { at: '26/10/2026 02:00', result: 'failed' },
  },
  {
    id: 'mc-4', code: 'HN_KET_HON', name: 'Hợp nhất kết hôn (nháp)',
    description: 'Đang cấu hình.',
    status: 'draft', dataStatus: 'EMPTY', targetDbId: '1', targetTable: 'HS_KHAI_SINH',
    sources: [{ datasetId: 'ds-kethon-htdt' }, { datasetId: 'ds-khaitu-htdt' }],
    combineType: 'join', baseTable: '', joins: [], unionAll: true, unionColumns: [], filters: [], sourceFilters: {}, orderBy: [], selectColumns: [],
    mappings: {},
    targetKey: { mode: 'auto', column: '' },
    duplicateRule: 'keep_old', duplicateTimeColumn: '', sourcePriority: [],
    dataCount: 0,
    schedule: 'Thủ công', createdBy: 'Phạm Quốc Dũng', createdAt: '27/10/2026 16:30',
  },
];

export const mergeRunLogs: MergeRunLog[] = [
  {
    id: '3105', configId: 'mc-1', activity: 'convert', createdAt: '28/10/2026 01:00:00', startedAt: '28/10/2026 01:00:05', endedAt: '28/10/2026 01:01:17', duration: '1 phút 12 giây', result: 'success',
    perSource: [{ datasetId: ks, collected: 8120, processed: 8096 }, { datasetId: kst, collected: 3460, processed: 3431 }], merged: 11315, createdBy: 'Hệ thống (lịch)',
  },
  {
    id: '3088', configId: 'mc-1', activity: 'convert', createdAt: '27/10/2026 01:00:00', startedAt: '27/10/2026 01:00:03', endedAt: '27/10/2026 01:04:43', duration: '4 phút 40 giây', result: 'success',
    perSource: [{ datasetId: ks, collected: 8000, processed: 7978 }, { datasetId: kst, collected: 3406, processed: 3380 }], merged: 11146, createdBy: 'Nguyễn Văn A',
  },
  {
    id: '3087', configId: 'mc-1', activity: 'clear', createdAt: '27/10/2026 00:52:10', startedAt: '27/10/2026 00:52:12', endedAt: '27/10/2026 00:52:20', duration: '8 giây', result: 'success',
    perSource: [], clearedRecords: 11380, createdBy: 'Nguyễn Văn A',
  },
  {
    id: '3096', configId: 'mc-2', activity: 'convert', createdAt: '27/10/2026 15:20:05', startedAt: '27/10/2026 15:20:11', endedAt: '27/10/2026 15:26:13', duration: '6 phút 02 giây', result: 'success',
    perSource: [{ datasetId: cd, collected: 12450, processed: 12436 }, { datasetId: ks, collected: 8120, processed: 8120 }, { datasetId: bh, collected: 11980, processed: 11980 }],
    merged: 12436, createdBy: 'Trần Thị Bình',
  },
  {
    id: '3071', configId: 'mc-3', activity: 'convert', createdAt: '26/10/2026 02:00:00', startedAt: '26/10/2026 02:00:00', endedAt: '26/10/2026 02:00:12', duration: '12 giây', result: 'failed',
    errorCode: 'MERGE-SRC-404: Nguồn Người có công thay đổi cấu trúc (thiếu cột SO_CCCD)',
    perSource: [{ datasetId: cd, collected: 12450, processed: 0 }, { datasetId: ncc, collected: 2310, processed: 0 }], merged: 0,
    createdBy: 'Hệ thống (lịch)',
  },
];

export const findDataset = (id: string) => mergeSourceDatasets.find(d => d.id === id);

// Quy tắc bật / khóa thao tác – thống nhất với màn Xử lý dữ liệu (tài liệu thiết kế 7.12).
// Trả về lý do khóa (undefined = dùng được); danh sách và màn chi tiết dùng chung.
export const hasMergeData = (c: MergeConfig) => c.dataCount > 0;
export const mergeActionReasons = (c: MergeConfig) => {
  const data = hasMergeData(c);
  const notReady = c.status === 'draft' ? 'Chưa hoàn thành cấu hình (bản nháp)'
    : c.status === 'inactive' ? 'Cấu hình đang ngưng hoạt động' : undefined;
  return {
    // 1 nút Thực thi: chưa có dữ liệu → chạy toàn bộ; đã có → chạy tăng dần theo thay đổi của nguồn
    run: notReady,
    clear: data ? undefined : 'Chưa có dữ liệu',
    schedule: c.status === 'draft' ? 'Chưa hoàn thành cấu hình (bản nháp)' : undefined,
    // Bật / tắt hoạt động: chỉ khi không phải bản nháp
    toggle: c.status === 'draft' ? 'Bản nháp – lưu và kích hoạt cấu hình trước' : undefined,
    remove: data ? 'Đã có dữ liệu – xóa dữ liệu trước khi xóa cấu hình' : undefined,
  };
};

// Loại nguồn của cấu hình: tự tính từ các nguồn đã chọn
export const getSourceGroup = (sources: MergeSourceRef[]): SourceGroup | 'Kết hợp' => {
  const groups = new Set(sources.map(s => findDataset(s.datasetId)?.group).filter(Boolean));
  if (groups.size > 1) return 'Kết hợp';
  return (groups.values().next().value as SourceGroup) || 'Trong ngành';
};

// --- Kết quả kết hợp ---
type CombineHolder = Pick<MergeConfig, 'combineType' | 'baseTable' | 'joins' | 'unionAll' | 'unionColumns' | 'filters' | 'sources' | 'selectColumns'> & Partial<Pick<MergeConfig, 'sourceFilters' | 'orderBy'>>;
export interface ResultColumn { ref: ColumnRef; label: string; type: string }
export const operandLabel = (operand: string) => (operand === UNION_OPERAND ? 'Gộp' : findDataset(operand)?.name || '?');
export const tableColumns = (datasetId: string): ResultColumn[] => {
  const ds = findDataset(datasetId);
  return (ds?.fields || []).map(f => ({ ref: colRef(datasetId, f.name), label: `${ds?.name}.${f.name}`, type: f.type }));
};
// Join: bảng chính + các bảng nối theo thứ tự
export const joinTables = (c: CombineHolder) => [c.baseTable, ...c.joins.map(j => j.table)].filter(Boolean);
// Cột dùng được ở vế trái điều kiện ghép của bảng nối thứ i: bảng chính và các bảng nối phía trên
export const columnsBeforeJoin = (c: CombineHolder, i: number) => [c.baseTable, ...c.joins.slice(0, i).map(j => j.table)].filter(Boolean).flatMap(tableColumns);
// Join: toàn bộ cột của bảng chính + bảng nối (để chọn cột lấy ra, điều kiện ON / WHERE)
export const allJoinColumns = (c: CombineHolder) => joinTables(c).flatMap(tableColumns);
// Cột kết quả kết hợp (sang bước Bảng đích & ánh xạ): Join = các cột được chọn lấy ra; Union = các cột ghép
export const resultColumns = (c: CombineHolder): ResultColumn[] => {
  if (c.combineType === 'union') {
    return c.unionColumns.filter(u => u.name.trim()).map(u => {
      const first = Object.entries(u.refs).find(([, f]) => f);
      const type = first ? findDataset(first[0])?.fields.find(f => f.name === first[1])?.type || '' : '';
      return { ref: colRef(UNION_OPERAND, u.name), label: `Gộp.${u.name}`, type };
    });
  }
  return allJoinColumns(c).filter(x => (c.selectColumns || []).includes(x.ref));
};
export const columnLabel = (_c: unknown, ref: ColumnRef) => {
  const { operand, field } = splitRef(ref);
  return ref ? `${operandLabel(operand)}.${field}` : '';
};
// Bảng có thể "không có dòng khớp" (cột của nó có thể trống): bảng nối Left / Full Join,
// và với Full Join thì cả bảng chính cùng các bảng nối phía trên
export const isOptionalTable = (c: CombineHolder, datasetId: string) =>
  c.combineType === 'join' && c.joins.some((j, i) =>
    (j.type !== 'inner' && j.table === datasetId)
    || (j.type === 'full' && (c.baseTable === datasetId || c.joins.slice(0, i).some(x => x.table === datasetId))));
// Cột có thể trống do kiểu nối → cảnh báo khi đổ vào cột đích không cho phép trống
export const isOptionalColumn = (c: CombineHolder, ref: ColumnRef) => isOptionalTable(c, splitRef(ref).operand);
export const usedSources = (c: CombineHolder) => new Set(c.combineType === 'union'
  ? c.sources.map(s => s.datasetId).filter(id => c.unionColumns.some(u => u.refs[id]))
  : joinTables(c));
export const combineFamily = (c: CombineHolder): 'JOIN' | 'UNION' | '' =>
  (c.combineType === 'union' ? c.unionColumns.length > 0 : !!c.baseTable && c.joins.length > 0) ? COMBINE_LABEL[c.combineType] : '';
export const hasUnionOrFull = (c: CombineHolder) => c.combineType === 'union' || c.joins.some(j => j.type === 'full');

// Diễn giải dạng câu lệnh (xem lại, chi tiết)
export const describeOn = (j: JoinStep) => j.conditions
  .map(x => `${columnLabel(null, x.left)} ${x.operator} ${x.rightKind === 'value' ? `'${x.value}'` : columnLabel(null, x.right)}`)
  .join(' AND ');
export const describeJoinStep = (j: JoinStep) => `${JOIN_TYPE_LABEL[j.type].toUpperCase()} ${operandLabel(j.table)}${j.conditions.length ? ` ON ${describeOn(j)}` : ''}`;
export const describeWhere = (c: CombineHolder) => c.filters
  .map(f => `${columnLabel(null, f.field)} ${FILTER_OPERATOR_LABEL[f.operator].toLowerCase()}${filterNeedsValue(f.operator) ? ` ${f.value}` : ''}`)
  .join(' AND ');
export const describeSelect = (c: CombineHolder) => (c.combineType === 'join' ? (c.selectColumns || []).map(r => columnLabel(null, r)).join(', ') : '');
export const describeCombine = (c: CombineHolder) => {
  const where = describeWhere(c);
  const head = c.combineType === 'union'
    ? `${c.sources.map(s => operandLabel(s.datasetId)).join(` ${unionLabel(c.unionAll).toUpperCase()} `)} · ${c.unionColumns.length} cột ghép`
    : [operandLabel(c.baseTable), ...c.joins.map(describeJoinStep)].join(' ');
  return [head, where && `WHERE ${where}`].filter(Boolean).join(' · ');
};

// --- Câu lệnh SQL tương ứng (hiển thị ở bước Kết hợp, Xem lại & lưu, màn Chi tiết) ---
// Cột kết quả Union viết dạng t.COT (bảng gộp đặt tên t)
export const sqlCol = (ref: ColumnRef) => {
  const { operand, field } = splitRef(ref);
  return operand === UNION_OPERAND ? `t.${field}` : columnLabel(null, ref);
};
const sqlLiteral = (v: string) => (/^-?\d+(\.\d+)?$/.test(v.trim()) ? v.trim() : `'${v.trim()}'`);
export const sqlCondition = (f: WhereCondition) => {
  const col = sqlCol(f.field);
  if (f.operator === 'is_null') return `${col} IS NULL`;
  if (f.operator === 'not_null') return `${col} IS NOT NULL`;
  if (f.operator === 'contains') return `${col} LIKE '%${f.value.trim()}%'`;
  if (f.operator === 'in') return `${col} IN (${f.value.split(';').map(x => x.trim()).filter(Boolean).map(sqlLiteral).join(', ')})`;
  return `${col} ${f.operator} ${sqlLiteral(f.value)}`;
};
// WHERE a / AND b (mỗi điều kiện 1 dòng)
export const sqlWhereLines = (filters: WhereCondition[] = []) =>
  filters.filter(f => f.field).map((f, i) => `${i ? 'AND' : 'WHERE'} ${sqlCondition(f)}`);
export const sqlOrderLine = (orderBy: OrderByItem[] = []) => {
  const items = orderBy.filter(o => o.field);
  return items.length ? `ORDER BY ${items.map(o => `${sqlCol(o.field)} ${o.dir.toUpperCase()}`).join(', ')}` : '';
};
// 1 bảng nối: LEFT JOIN Bảng / ON a = b / AND c = 1
export const sqlJoinLines = (j: JoinStep) => {
  const conds = j.conditions.filter(x => x.left && (x.rightKind === 'column' ? x.right : x.value.trim()));
  return [
    `${JOIN_TYPE_LABEL[j.type].toUpperCase()} ${operandLabel(j.table)}`,
    ...conds.map((x, k) => `${k ? 'AND' : 'ON'} ${columnLabel(null, x.left)} ${x.operator} ${x.rightKind === 'value' ? sqlLiteral(x.value) : columnLabel(null, x.right)}`),
  ];
};
// Toàn bộ câu lệnh, mỗi mệnh đề 1 dòng
export const sqlLines = (c: CombineHolder): string[] => {
  const order = sqlOrderLine(c.orderBy);
  if (c.combineType === 'union') {
    const named = c.unionColumns.filter(u => u.name.trim());
    const parts = c.sources.map(s => {
      const ds = findDataset(s.datasetId);
      const cols = named.map(u => (u.refs[s.datasetId] ? `${ds?.name}.${u.refs[s.datasetId]} AS ${u.name}` : `NULL AS ${u.name}`));
      return [`    SELECT ${cols.join(', ') || '*'}`, `    FROM ${ds?.name}`, ...sqlWhereLines(c.sourceFilters?.[s.datasetId]).map(l => `    ${l}`)];
    });
    return [
      'SELECT *',
      'FROM (',
      ...parts.flatMap((p, i) => (i ? [`    ${unionLabel(c.unionAll).toUpperCase()}`, ...p] : p)),
      ') t',
      ...sqlWhereLines(c.filters),
      ...(order ? [order] : []),
    ];
  }
  const select = (c.selectColumns || []).map(r => columnLabel(null, r));
  return [
    `SELECT ${select.length ? select.join(', ') : '*'}`,
    `FROM ${operandLabel(c.baseTable)}`,
    ...c.joins.filter(j => j.table).flatMap(sqlJoinLines),
    ...sqlWhereLines(c.filters),
    ...(order ? [order] : []),
  ];
};
export const describeMapping = (cfg: unknown, m?: ColumnMapping) => {
  if (!m) return '';
  if (m.mode === 'fixed') return m.value ? `“${m.value}”` : '';
  return m.columns.filter(Boolean).map(r => columnLabel(cfg, r)).join(' → ');
};
export const mappingFilled = (m?: ColumnMapping) => !!m && (m.mode === 'fixed' ? !!m.value.trim() : m.columns.some(Boolean));

// Nhóm kiểu dữ liệu để cảnh báo khi 2 vế điều kiện khác kiểu
export const typeFamily = (t: string) => {
  const u = t.toUpperCase();
  if (u.startsWith('NUMBER') || u.startsWith('INT') || u.startsWith('DECIMAL')) return 'số';
  if (u.startsWith('DATE') || u.startsWith('TIMESTAMP')) return 'ngày';
  return 'chuỗi';
};

// --- Quy tắc xử lý nguồn (nhóm và tên quy tắc giống màn Xử lý dữ liệu) ---
export const RULE_GROUP_LABEL: Record<RuleGroup, string> = { clean: 'Làm sạch', standardize: 'Chuẩn hóa', transform: 'Biến đổi' };
export const RULE_KINDS: { kind: SourceRuleKind; group: RuleGroup; title: string }[] = [
  { kind: 'format', group: 'clean', title: 'Kiểm tra quy tắc về chuẩn định dạng' },
  { kind: 'validity', group: 'clean', title: 'Kiểm tra tính hợp lệ của dữ liệu' },
  { kind: 'replace', group: 'clean', title: 'Xử lý, thay thế giá trị, thiếu dữ liệu' },
  { kind: 'dedup', group: 'standardize', title: 'Khử trùng trước khi hợp nhất' },
  { kind: 'reference', group: 'standardize', title: 'Xử lý vi phạm về ràng buộc thuộc tính tham chiếu' },
  { kind: 'convert', group: 'transform', title: 'Biến đổi định dạng dữ liệu' },
];
export const ruleGroupOf = (kind: SourceRuleKind) => RULE_KINDS.find(k => k.kind === kind)?.group || 'clean';

// Ô nhập của từng loại quy tắc: 'field' = chọn trường của nguồn, 'select' = chọn từ danh sách, 'text' = nhập tay
export interface RuleInput {
  key: 'field' | 'operator' | 'value' | 'replaceWith' | 'action';
  label: string;
  type: 'field' | 'select' | 'text';
  options?: string[];
  enabled?: (r: SourceRule) => boolean;
}
const EXCEPTION_ACTIONS = ['Loại bỏ bản ghi lỗi', 'Đánh dấu cảnh báo', 'Gán giá trị rỗng (NULL)'];
export const RULE_INPUTS: Record<SourceRuleKind, RuleInput[]> = {
  format: [
    { key: 'field', label: 'Trường áp dụng', type: 'field' },
    { key: 'operator', label: 'Quy tắc định dạng', type: 'select', options: ['Đúng định dạng CCCD', 'Đúng định dạng Email', 'Đúng định dạng Số điện thoại', 'Đúng định dạng ngày dd/mm/yyyy'] },
    { key: 'action', label: 'Xử lý ngoại lệ', type: 'select', options: EXCEPTION_ACTIONS },
  ],
  validity: [
    { key: 'field', label: 'Trường áp dụng', type: 'field' },
    { key: 'operator', label: 'Điều kiện hợp lệ', type: 'select', options: ['Bằng (=)', 'Khác (!=)', 'Lớn hơn (>)', 'Nhỏ hơn (<)', 'Lớn hơn hoặc bằng (>=)', 'Nhỏ hơn hoặc bằng (<=)', 'Thuộc danh sách (IN)', 'Không thuộc danh sách (NOT IN)', 'Bao gồm (%s%)', 'Khớp biểu thức nâng cao (REGEX)'] },
    { key: 'value', label: 'Giá trị kiểm tra', type: 'text' },
    { key: 'action', label: 'Xử lý ngoại lệ', type: 'select', options: EXCEPTION_ACTIONS },
  ],
  replace: [
    { key: 'field', label: 'Trường áp dụng', type: 'field' },
    { key: 'operator', label: 'Chọn điều kiện', type: 'select', options: ['Rỗng (thiếu dữ liệu)', 'Bằng với', 'Bắt đầu bằng', 'Kết thúc bằng', 'Bao gồm'] },
    { key: 'value', label: 'Giá trị nguồn', type: 'text', enabled: r => r.operator !== 'Rỗng (thiếu dữ liệu)' },
    { key: 'replaceWith', label: 'Giá trị thay thế', type: 'text' },
  ],
  dedup: [], // giao diện riêng: Trường khóa khử trùng (nhiều trường) + Sắp xếp dữ liệu (nhiều cột, không bắt buộc)
  reference: [
    { key: 'field', label: 'Trường áp dụng', type: 'field' },
    { key: 'operator', label: 'Danh mục tham chiếu', type: 'select', options: ['Danh mục Giới tính', 'Danh mục Dân tộc', 'Danh mục Quốc tịch', 'Danh mục Tỉnh/Thành', 'Danh mục Phường/Xã'] },
    { key: 'action', label: 'Hành động', type: 'select', options: ['Từ chối bản ghi vi phạm', 'Gán giá trị rỗng (NULL)', 'Gán giá trị mặc định', 'Đánh dấu cảnh báo'] },
    { key: 'value', label: 'Giá trị mặc định', type: 'text', enabled: r => r.action === 'Gán giá trị mặc định' },
  ],
  convert: [
    { key: 'field', label: 'Trường áp dụng', type: 'field' },
    { key: 'operator', label: 'Kiểu dữ liệu', type: 'select', options: ['Chuỗi ký tự', 'Ngày tháng', 'Thời gian', 'Số nguyên', 'Số thập phân', 'Tiền tệ'] },
    { key: 'value', label: 'Thông tin chuyển đổi', type: 'select', options: ['dd/mm/yyyy', 'yyyy-mm-dd', 'VIẾT HOA', 'viết thường', 'Bỏ dấu tiếng Việt', 'Bỏ khoảng trắng thừa', '0,000'] },
  ],
};
export const inputEnabled = (i: RuleInput, r: SourceRule) => !i.enabled || i.enabled(r);
export const ruleIncomplete = (r: SourceRule) => r.kind === 'dedup'
  ? !(r.keyFields || []).length || (r.sorts || []).some(x => !x.field)
  : RULE_INPUTS[r.kind].some(i => inputEnabled(i, r) && !String(r[i.key] || '').trim());
export const describeRule = (r: SourceRule) => r.kind === 'dedup'
  ? [`Trường khóa: ${(r.keyFields || []).join(', ')}`, ...((r.sorts || []).length ? [`Sắp xếp: ${(r.sorts || []).map(x => `${x.field} ${x.dir.toUpperCase()}`).join(', ')}`] : [])].join(' · ')
  : RULE_INPUTS[r.kind].filter(i => i.key !== 'field' && inputEnabled(i, r) && r[i.key]).map(i => `${i.label}: ${r[i.key]}`).join(' · ');
export const hasUnsavedRules = (rules?: SourceRule[]) => (rules || []).some(r => r.editing);
export const countRules = (rules?: SourceRule[]) => {
  const c: Record<RuleGroup, number> = { clean: 0, standardize: 0, transform: 0 };
  (rules || []).forEach(r => { c[ruleGroupOf(r.kind)]++; });
  return c;
};

// Khóa của bản ghi nguồn (căn cứ cập nhật): khóa chính của bộ dữ liệu, hoặc trường người dùng chỉ định
export const sourceKeyOf = (ref: MergeSourceRef) => (ref.keyFields?.length ? ref.keyFields : findDataset(ref.datasetId)?.keyFields || []);
// Cột kết quả có phải khóa nguồn không (dùng để cảnh báo khi chọn làm khóa chính bảng đích);
// cột gộp của Union là khóa nguồn khi mọi nguồn đều lấy từ trường khóa của nguồn đó
export const isSourceKeyColumn = (cfg: CombineHolder, ref: ColumnRef) => {
  const { operand, field } = splitRef(ref);
  if (operand === UNION_OPERAND) {
    const u = cfg.unionColumns.find(x => x.name === field);
    return !!u && cfg.sources.every(s => !!u.refs[s.datasetId] && sourceKeyOf(s).includes(u.refs[s.datasetId]));
  }
  const src = cfg.sources.find(s => s.datasetId === operand);
  return !!src && sourceKeyOf(src).includes(field);
};

// Dữ liệu bảng đích mẫu (lần chạy gần nhất) – minh họa cách lưu vết để cập nhật khi nguồn thay đổi
export interface MergeSampleData {
  note: string;
  columns: string[];
  rows: Record<string, string>[];
  unmatched?: { source: string; key: string; reason: string }[];
}
export const MERGE_SAMPLE_DATA: Record<string, MergeSampleData> = {
  'mc-1': {
    note: 'Union All Khai sinh (Hộ tịch điện tử) + Khai sinh (hệ thống tỉnh), lọc NGAY_DANG_KY từ 01/01/2016. Khóa chính MA_SO_DINH_DANH theo cột Gộp.MA_SO_DINH_DANH; trùng khóa thì ưu tiên nguồn Khai sinh (Hộ tịch điện tử). Mỗi dòng giữ (DIP_SourceId, DIP_RefId) của bản ghi nguồn tạo ra dòng.',
    columns: ['MA_SO_DINH_DANH', 'HO_TEN', 'NGAY_SINH', 'GIOI_TINH', 'NOI_SINH', 'DAN_TOC', 'HO_TEN_CHA', 'HO_TEN_ME', 'NGAY_DANG_KY', 'DIP_SourceId', 'DIP_RefId'],
    rows: [
      { MA_SO_DINH_DANH: '001224000101', HO_TEN: 'Nguyễn Minh Khang', NGAY_SINH: '12/03/2024', GIOI_TINH: '1', NOI_SINH: 'BV Phụ sản Hà Nội', DAN_TOC: 'Kinh', HO_TEN_CHA: 'Nguyễn Văn Hùng', HO_TEN_ME: 'Trần Thị Mai', NGAY_DANG_KY: '20/03/2024', DIP_SourceId: 'Khai sinh', DIP_RefId: 'SO_DANG_KY=KS-3310' },
      { MA_SO_DINH_DANH: '046224000215', HO_TEN: 'Lê Bảo Ngọc', NGAY_SINH: '05/07/2024', GIOI_TINH: '2', NOI_SINH: 'BV Trung ương Huế', DAN_TOC: 'Kinh', HO_TEN_CHA: 'Lê Văn Tâm', HO_TEN_ME: 'Phạm Thị Hoa', NGAY_DANG_KY: '15/07/2024', DIP_SourceId: 'Khai sinh', DIP_RefId: 'SO_DANG_KY=KS-3311' },
      { MA_SO_DINH_DANH: '079224000377', HO_TEN: 'TRẦN GIA HUY', NGAY_SINH: '21/01/2024', GIOI_TINH: 'Nam', NOI_SINH: 'BV Từ Dũ', DAN_TOC: 'Kinh', HO_TEN_CHA: '', HO_TEN_ME: '', NGAY_DANG_KY: '02/02/2024', DIP_SourceId: 'Khai sinh (hệ thống tỉnh)', DIP_RefId: 'ID=501' },
      { MA_SO_DINH_DANH: '038224000412', HO_TEN: 'HOÀNG ANH THƯ', NGAY_SINH: '30/09/2023', GIOI_TINH: 'Nữ', NOI_SINH: 'BV Đa khoa Thanh Hóa', DAN_TOC: 'Mường', HO_TEN_CHA: '', HO_TEN_ME: '', NGAY_DANG_KY: '10/10/2023', DIP_SourceId: 'Khai sinh (hệ thống tỉnh)', DIP_RefId: 'ID=502' },
    ],
    unmatched: [
      { source: 'Khai sinh (hệ thống tỉnh)', key: 'ID=503', reason: 'Trùng MA_SO_DINH_DANH 001224000101 với Khai sinh KS-3310 – giữ dòng theo ưu tiên nguồn (Khai sinh), dòng này lưu ở vùng tạm' },
      { source: 'Khai sinh (hệ thống tỉnh)', key: 'ID=517', reason: 'Thiếu giá trị bắt buộc: HO_TEN trống – không ghi vào đích' },
    ],
  },
  'mc-2': {
    note: 'Bảng chính Công dân, LEFT JOIN Khai sinh và LEFT JOIN BHXH (đang hoạt động) theo CCCD. ID bảng đích lấy theo cột Công dân.ID_CD; HO_TEN lấy theo độ ưu tiên Công dân → BHXH → Khai sinh.',
    columns: ['ID', 'CCCD', 'HO_TEN', 'DIA_CHI', 'MA_SO_BHXH', 'NOI_KCB', 'NOI_SINH', 'DIP_RefId', 'DIP_SourceRefs'],
    rows: [
      { ID: '15', CCCD: '001090000123', HO_TEN: 'Nguyễn Văn An', DIA_CHI: 'Hà Nội', MA_SO_BHXH: '0123456789', NOI_KCB: 'BV Bạch Mai', NOI_SINH: 'BV Phụ sản Hà Nội', DIP_RefId: 'Công dân:15', DIP_SourceRefs: 'BHXH:HS-802 · Khai sinh:KS-3310' },
      { ID: '16', CCCD: '046185000456', HO_TEN: 'Trần Thị Bình', DIA_CHI: 'Huế', MA_SO_BHXH: '', NOI_KCB: '', NOI_SINH: 'BV Trung ương Huế', DIP_RefId: 'Công dân:16', DIP_SourceRefs: 'BHXH:– · Khai sinh:KS-3311' },
      { ID: '17', CCCD: '079200000789', HO_TEN: 'Lê Minh Châu', DIA_CHI: 'TP.HCM', MA_SO_BHXH: '7912345678', NOI_KCB: 'BV Nhân dân 115', NOI_SINH: '', DIP_RefId: 'Công dân:17', DIP_SourceRefs: 'BHXH:HS-804 · Khai sinh:–' },
      { ID: '18', CCCD: '038195000321', HO_TEN: 'Phạm Quốc Dũng', DIA_CHI: 'Thanh Hóa', MA_SO_BHXH: '', NOI_KCB: '', NOI_SINH: 'TTYT Thanh Hóa', DIP_RefId: 'Công dân:18', DIP_SourceRefs: 'BHXH:– · Khai sinh:KS-3312' },
    ],
    unmatched: [
      { source: 'Người tham gia BHXH', key: 'HS-805', reason: 'CCCD 099999000111 không có trong Công dân' },
      { source: 'Người tham gia BHXH', key: 'HS-803', reason: 'Trùng CCCD với HS-804 – lấy bản cập nhật mới nhất (HS-804)' },
      { source: 'Công dân', key: '21', reason: 'Thiếu giá trị bắt buộc: HO_TEN trống ở mọi cột ưu tiên – không ghi vào đích' },
    ],
  },
};

// Cấu hình đã có dữ liệu nhưng chưa có mẫu viết sẵn (VD vừa tạo và Chuyển đổi trên prototype):
// sinh nhiều dòng minh họa (có phân trang) theo cột bảng đích, cách lấy khóa chính và nguồn tạo dòng
const HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Ngô', 'Dương', 'Lý'];
const DEM = ['Văn', 'Thị', 'Minh', 'Quốc', 'Thu', 'Gia', 'Bảo', 'Ngọc', 'Hữu', 'Thanh'];
const TEN = ['An', 'Bình', 'Châu', 'Dũng', 'Hạnh', 'Khang', 'Lan', 'Mai', 'Nam', 'Phúc', 'Quân', 'Thảo', 'Tuấn', 'Vy', 'Yến', 'Hùng', 'Long', 'Trang'];
const TINH: [string, string][] = [['001', 'Hà Nội'], ['079', 'TP. Hồ Chí Minh'], ['046', 'Thừa Thiên Huế'], ['038', 'Thanh Hóa'], ['048', 'Đà Nẵng'],
  ['031', 'Hải Phòng'], ['092', 'Cần Thơ'], ['040', 'Nghệ An'], ['052', 'Bình Định'], ['075', 'Đồng Nai']];
const DUONG = ['Lê Lợi', 'Trần Hưng Đạo', 'Nguyễn Trãi', 'Hai Bà Trưng', 'Lý Thường Kiệt', 'Hùng Vương', 'Phan Chu Trinh', 'Quang Trung'];
const p2 = (n: number) => String(n).padStart(2, '0');
const fakeName = (i: number) => `${HO[i % HO.length]} ${DEM[(i * 7) % DEM.length]} ${TEN[(i * 5 + Math.floor(i / 12)) % TEN.length]}`;
const fakeCccd = (i: number) => `${TINH[i % TINH.length][0]}${i % 2}${p2(60 + ((i * 7) % 40))}${String(100123 + i * 37).padStart(6, '0')}`;
const fakeDate = (i: number, from = 1960, span = 60) => `${p2(1 + ((i * 7) % 28))}/${p2(1 + ((i * 5) % 12))}/${from + ((i * 13) % span)}`;
const pick = (list: string[], i: number) => list[i % list.length];
const FAKE: { test: RegExp; value: (i: number) => string }[] = [
  { test: /CCCD|DINH_DANH|CMND/, value: fakeCccd },
  { test: /HO_TEN|HOTEN/, value: fakeName },
  { test: /NGAY_DANG_KY|NGAY_CAP|NGAY_CONG_CHUNG|NGAY_THU_LY|NGAY_HUONG|NGAY_TUYEN_AN|NGAY_THANH_LAP/, value: i => fakeDate(i, 2016, 10) },
  { test: /NGAY/, value: i => fakeDate(i) },
  { test: /GIOI_TINH|GIOITINH/, value: i => (i % 2 ? '2' : '1') },
  { test: /KCB/, value: i => pick(['BV Bạch Mai', 'BV Nhân dân 115', 'BV Trung ương Huế', 'BV Đa khoa Đà Nẵng', 'BV Chợ Rẫy', 'TTYT quận Cầu Giấy'], i) },
  { test: /NOI_SINH/, value: i => `BV Đa khoa ${TINH[(i * 3) % TINH.length][1]}` },
  { test: /DIA_CHI|NOI_|QUE_QUAN/, value: i => `Số ${1 + ((i * 13) % 199)} ${pick(DUONG, i)}, ${TINH[(i * 3) % TINH.length][1]}` },
  { test: /DAN_TOC|DANTOC/, value: i => pick(['Kinh', 'Kinh', 'Kinh', 'Tày', 'Mường', 'Kinh', 'Thái', 'Kinh', 'Khmer', 'Nùng'], i) },
  { test: /BHXH/, value: i => (i % 4 === 1 ? '' : String(1234567890 + i * 7919).slice(0, 10)) },
  { test: /CHINH_SACH/, value: i => pick(['Thương binh', 'Bệnh binh', 'Thân nhân liệt sĩ', 'Người có công giúp đỡ cách mạng'], i) },
  { test: /MUC_AN/, value: i => pick(['', '12 tháng tù cho hưởng án treo', '', 'Phạt tiền 20.000.000 đồng', '24 tháng tù'], i) },
  { test: /MUC_|SO_TIEN|LUONG/, value: i => String(1500000 + ((i * 137000) % 9000000)) },
  { test: /TEN_DN/, value: i => `Công ty TNHH ${pick(['Thương mại', 'Xây dựng', 'Dịch vụ', 'Công nghệ', 'Vận tải'], i)} ${pick(TEN, i * 3)}` },
  { test: /LOAI_PHIEU/, value: i => (i % 3 ? 'Số 1' : 'Số 2') },
  { test: /TOI_DANH/, value: i => pick(['', 'Trộm cắp tài sản', '', 'Vi phạm quy định về giao thông', 'Cố ý gây thương tích'], i) },
  { test: /LOAI_HOP_DONG/, value: i => pick(['Mua bán nhà ở', 'Tặng cho quyền sử dụng đất', 'Ủy quyền', 'Thế chấp tài sản', 'Thuê nhà'], i) },
  { test: /TO_CHUC/, value: i => `Văn phòng công chứng ${pick(TEN, i)} ${TINH[i % TINH.length][1]}` },
  { test: /NOI_DUNG/, value: i => pick(['Cải chính họ, chữ đệm, tên', 'Bổ sung thông tin dân tộc', 'Thay đổi quốc tịch', 'Cải chính ngày sinh'], i) },
  { test: /TRANG_THAI/, value: i => pick(['Đang thi hành', 'Chưa thi hành', 'Đang thi hành'], i) },
  { test: /^LOAI$/, value: i => (i % 3 ? 'Tạm trú' : 'Tạm vắng') },
  { test: /SO_THANH_VIEN/, value: i => String(1 + ((i * 3) % 7)) },
  { test: /DIEN_TICH/, value: i => String(60 + ((i * 47) % 900)) },
];
const fakeValue = (col: MergeTargetColumn, i: number) => {
  const name = col.name.toUpperCase();
  const hit = FAKE.find(f => f.test.test(name));
  if (hit) return hit.value(i);
  if (/^(SO_|MA_|ID)/.test(name)) return `${name.split('_').map(w => w[0]).join('')}-${String(10001 + i)}`;
  if (/NUMBER|INT|DECIMAL/i.test(col.type)) return String(100 + i);
  if (/DATE|TIMESTAMP/i.test(col.type)) return fakeDate(i);
  return `Giá trị ${i + 1}`;
};
// Số dòng minh họa: 28–62 tùy cấu hình, không vượt quá số bản ghi thực
const sampleSize = (cfg: MergeConfig) => Math.min(cfg.dataCount, 28 + ((cfg.id.length * 11 + cfg.code.length * 7) % 35));
export const buildSampleData = (cfg: MergeConfig, cols: MergeTargetColumn[]): MergeSampleData | undefined => {
  if (!cols.length || !cfg.sources.length) return undefined;
  const names = cols.map(c => c.name);
  const isJoin = cfg.combineType === 'join';
  const columns = [...names, 'DIP_SourceId', 'DIP_RefId', ...(isJoin ? ['DIP_SourceRefs'] : [])];
  const rowSources = isJoin ? [cfg.baseTable || cfg.sources[0].datasetId] : cfg.sources.map(s => s.datasetId);
  const rows = Array.from({ length: sampleSize(cfg) }, (_, i) => {
    const src = rowSources[i % rowSources.length];
    const ref = cfg.sources.find(s => s.datasetId === src);
    const keyField = (ref && sourceKeyOf(ref)[0]) || 'ID';
    const row: Record<string, string> = {};
    cols.forEach(c => {
      if (c.isKey) row[c.name] = cfg.targetKey.mode === 'auto' ? String(1001 + i) : fakeValue(c, i);
      else row[c.name] = mappingFilled(cfg.mappings[c.name]) ? fakeValue(c, i) : '';
    });
    row.DIP_SourceId = findDataset(src)?.name || src;
    row.DIP_RefId = `${keyField}=${row[keyField] || 200 + i}`;
    if (isJoin) row.DIP_SourceRefs = cfg.joins.map(j => `${findDataset(j.table)?.name}:${i % 4 === 3 ? '–' : `#${300 + i}`}`).join(' · ');
    return row;
  });
  return {
    note: `Dữ liệu minh họa (prototype) cho ${isJoin ? 'Join' : unionLabel(cfg.unionAll)} – ${describeCombine(cfg)}. Khóa chính ${cfg.targetKey.mode === 'auto' ? 'tự động' : 'theo cột'}; cập nhật căn cứ (DIP_SourceId, DIP_RefId)${isJoin ? ' và DIP_SourceRefs' : ''}.`,
    columns,
    rows,
  };
};

// Bổ sung dòng cho 2 mẫu viết sẵn (mc-1, mc-2) để bảng Dữ liệu đích có nhiều trang
const vc = (name: string): MergeTargetColumn => ({ name, type: 'VARCHAR2(200)' });
for (let i = 4; i < 46; i++) {
  const tinh = i % 3 === 2;
  const r: Record<string, string> = {};
  MERGE_SAMPLE_DATA['mc-1'].columns.forEach(c => { r[c] = fakeValue(vc(c), i); });
  // Trẻ sinh 2017–2024; đăng ký khai sinh sau ngày sinh 5–25 ngày; CCCD: mã tỉnh + giới tính/thế kỷ (2 nam, 3 nữ) + 2 số cuối năm sinh
  const born = new Date(2017 + (i * 13) % 8, (i * 5) % 12, 1 + (i * 7) % 28);
  const reg = new Date(born.getFullYear(), born.getMonth(), born.getDate() + 5 + (i * 3) % 21);
  const vn = (d: Date) => `${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${d.getFullYear()}`;
  r.NGAY_SINH = vn(born);
  r.NGAY_DANG_KY = vn(reg);
  r.MA_SO_DINH_DANH = `${TINH[i % TINH.length][0]}${i % 2 ? 3 : 2}${String(born.getFullYear()).slice(2)}${String(100123 + i * 37).padStart(6, '0')}`;
  r.NOI_SINH = `BV Đa khoa ${TINH[i % TINH.length][1]}`;
  r.GIOI_TINH = tinh ? (i % 2 ? 'Nữ' : 'Nam') : (i % 2 ? '2' : '1');
  if (tinh) { r.HO_TEN = r.HO_TEN.toUpperCase(); r.HO_TEN_CHA = ''; r.HO_TEN_ME = ''; }
  else { r.HO_TEN_CHA = `${r.HO_TEN.split(' ')[0]} Văn ${pick(TEN, i + 4)}`; r.HO_TEN_ME = fakeName(i + 3).replace(/ \S+ /, ' Thị '); }
  r.DIP_SourceId = tinh ? 'Khai sinh (hệ thống tỉnh)' : 'Khai sinh';
  r.DIP_RefId = tinh ? `ID=${500 + i}` : `SO_DANG_KY=KS-${3310 + i}`;
  MERGE_SAMPLE_DATA['mc-1'].rows.push(r);
}
for (let i = 4; i < 52; i++) {
  const r: Record<string, string> = {};
  MERGE_SAMPLE_DATA['mc-2'].columns.forEach(c => { r[c] = fakeValue(vc(c), i); });
  const noBh = i % 4 === 1, noKs = i % 5 === 2;
  r.ID = String(15 + i);
  r.DIA_CHI = TINH[(i * 3) % TINH.length][1];
  if (noBh) { r.MA_SO_BHXH = ''; r.NOI_KCB = ''; }
  if (noKs) r.NOI_SINH = '';
  r.DIP_RefId = `Công dân:${r.ID}`;
  r.DIP_SourceRefs = `BHXH:${noBh ? '–' : `HS-${800 + i}`} · Khai sinh:${noKs ? '–' : `KS-${3310 + i}`}`;
  MERGE_SAMPLE_DATA['mc-2'].rows.push(r);
}

// ===================================================================================
// Dữ liệu mẫu bổ sung (prototype): thêm bảng nguồn, cấu hình phủ đủ trạng thái dịch vụ × trạng thái dữ liệu,
// lịch sử chạy nhiều lần để danh sách / lịch sử / dữ liệu đích có phân trang.
// ===================================================================================
const F = (name: string, type: string): MergeSourceField => ({ name, type });
mergeSourceDatasets.push(
  {
    id: 'ds-nhancmc', name: 'Nhận cha, mẹ, con', sourceDb: 'CSDL Hộ tịch điện tử', group: 'Trong ngành', records: 1240, processedAt: '27/10/2026 14:25',
    serviceName: 'Thu thập hồ sơ nhận cha, mẹ, con từ Hệ thống hộ tịch điện tử', dataStatus: 'DATA_UPDATED', keyFields: ['SO_DANG_KY'],
    fields: [F('SO_DANG_KY', 'VARCHAR(20)'), F('SO_DINH_DANH_CON', 'VARCHAR(12)'), F('HO_TEN_CON', 'NVARCHAR(200)'), F('SO_DINH_DANH_CHA_ME', 'VARCHAR(12)'), F('HO_TEN_CHA_ME', 'NVARCHAR(200)'), F('NGAY_DANG_KY', 'DATE')],
  },
  {
    id: 'ds-thaydoiht', name: 'Thay đổi, cải chính hộ tịch', sourceDb: 'CSDL Hộ tịch điện tử', group: 'Trong ngành', records: 860, processedAt: '26/10/2026 23:40',
    serviceName: 'Thu thập hồ sơ thay đổi, cải chính hộ tịch', dataStatus: 'DATA_UPDATE_FAILED', keyFields: ['SO_DANG_KY'],
    fields: [F('SO_DANG_KY', 'VARCHAR(20)'), F('SO_DINH_DANH', 'VARCHAR(12)'), F('HO_TEN', 'NVARCHAR(200)'), F('NOI_DUNG_THAY_DOI', 'NVARCHAR(500)'), F('NGAY_DANG_KY', 'DATE')],
  },
  {
    id: 'ds-kethon-tinh', name: 'Kết hôn (hệ thống tỉnh)', sourceDb: 'CSDL Hộ tịch cấp tỉnh', group: 'Trong ngành', records: 1520, processedAt: '28/10/2026 08:10',
    serviceName: 'Thu thập đăng ký kết hôn từ hệ thống hộ tịch cấp tỉnh', dataStatus: 'PROCESSING', keyFields: ['ID'],
    fields: [F('ID', 'NUMBER(10)'), F('MA_DINH_DANH_CHONG', 'VARCHAR(12)'), F('MA_DINH_DANH_VO', 'VARCHAR(12)'), F('NGAYDANGKY', 'DATE'), F('NOIDANGKY', 'NVARCHAR(500)')],
  },
  {
    id: 'ds-lltp', name: 'Phiếu lý lịch tư pháp', sourceDb: 'CSDL Lý lịch tư pháp', group: 'Trong ngành', records: 5430, processedAt: '27/10/2026 21:00',
    serviceName: 'Thu thập phiếu lý lịch tư pháp đã cấp', dataStatus: 'DATA_UPDATED', keyFields: ['SO_PHIEU'],
    fields: [F('SO_PHIEU', 'VARCHAR(20)'), F('SO_CCCD', 'VARCHAR(12)'), F('HO_TEN', 'NVARCHAR(200)'), F('NGAY_SINH', 'DATE'), F('LOAI_PHIEU', 'VARCHAR(10)'), F('NGAY_CAP', 'DATE'), F('TINH_TRANG_AN_TICH', 'NVARCHAR(200)')],
  },
  {
    id: 'ds-antich', name: 'Án tích', sourceDb: 'CSDL Lý lịch tư pháp', group: 'Trong ngành', records: 2210, processedAt: '27/10/2026 21:05',
    serviceName: 'Thu thập thông tin án tích', dataStatus: 'DATA_UPDATED', keyFields: ['MA_AN_TICH'],
    fields: [F('MA_AN_TICH', 'VARCHAR(20)'), F('SO_CCCD', 'VARCHAR(12)'), F('TOI_DANH', 'NVARCHAR(300)'), F('MUC_AN', 'NVARCHAR(200)'), F('NGAY_TUYEN_AN', 'DATE')],
  },
  {
    id: 'ds-congchung', name: 'Hợp đồng công chứng', sourceDb: 'CSDL Công chứng', group: 'Trong ngành', records: 9870, processedAt: '28/10/2026 06:30',
    serviceName: 'Thu thập hợp đồng, giao dịch đã công chứng', dataStatus: 'DATA_UPDATED', keyFields: ['SO_CONG_CHUNG'],
    fields: [F('SO_CONG_CHUNG', 'VARCHAR(20)'), F('LOAI_HOP_DONG', 'NVARCHAR(200)'), F('CCCD_BEN_A', 'VARCHAR(12)'), F('CCCD_BEN_B', 'VARCHAR(12)'), F('NGAY_CONG_CHUNG', 'DATE'), F('TO_CHUC_CONG_CHUNG', 'NVARCHAR(300)')],
  },
  {
    id: 'ds-thads', name: 'Vụ việc thi hành án', sourceDb: 'CSDL Thi hành án dân sự', group: 'Trong ngành', records: 4320, processedAt: '25/10/2026 17:45',
    serviceName: 'Thu thập vụ việc thi hành án dân sự', dataStatus: 'DATA_UPDATE_FAILED', keyFields: ['MA_VU_VIEC'],
    fields: [F('MA_VU_VIEC', 'VARCHAR(20)'), F('CCCD_NGUOI_PHAI_THI_HANH', 'VARCHAR(12)'), F('HO_TEN', 'NVARCHAR(200)'), F('SO_TIEN_PHAI_THI_HANH', 'NUMBER(15)'), F('TRANG_THAI', 'NVARCHAR(100)'), F('NGAY_THU_LY', 'DATE')],
  },
  {
    id: 'ds-hogd', name: 'Hộ gia đình', sourceDb: 'CSDL Quốc gia về Dân cư', group: 'Ngoài ngành', records: 4100, processedAt: '27/10/2026 15:10',
    serviceName: 'Thu thập thông tin hộ gia đình', dataStatus: 'DATA_UPDATED', keyFields: ['MA_HO'],
    fields: [F('MA_HO', 'VARCHAR(20)'), F('SO_CCCD_CHU_HO', 'VARCHAR(12)'), F('DIA_CHI', 'NVARCHAR(500)'), F('SO_THANH_VIEN', 'NUMBER(3)')],
  },
  {
    id: 'ds-cutru', name: 'Tạm trú, tạm vắng', sourceDb: 'CSDL Quốc gia về Dân cư', group: 'Ngoài ngành', records: 2980, processedAt: '26/10/2026 12:00',
    serviceName: 'Thu thập thông tin tạm trú, tạm vắng', dataStatus: 'DATA_UPDATE_FAILED',
    fields: [F('SO_CCCD', 'VARCHAR(12)'), F('LOAI', 'NVARCHAR(50)'), F('DIA_CHI_TAM_TRU', 'NVARCHAR(500)'), F('TU_NGAY', 'DATE'), F('DEN_NGAY', 'DATE')],
  },
  {
    id: 'ds-huutri', name: 'Người hưởng lương hưu', sourceDb: 'CSDL Bảo hiểm xã hội', group: 'Ngoài ngành', records: 3020, processedAt: '28/10/2026 07:55',
    serviceName: 'Thu thập danh sách người hưởng lương hưu', dataStatus: 'PROCESSING', keyFields: ['MA_SO_BHXH'],
    fields: [F('MA_SO_BHXH', 'VARCHAR(10)'), F('CCCD', 'VARCHAR(12)'), F('HO_TEN', 'NVARCHAR(200)'), F('MUC_LUONG_HUU', 'NUMBER(12)'), F('NGAY_HUONG', 'DATE')],
  },
  {
    id: 'ds-doanhnghiep', name: 'Doanh nghiệp', sourceDb: 'CSDL Đăng ký doanh nghiệp', group: 'Ngoài ngành', records: 7650, processedAt: '27/10/2026 20:20',
    serviceName: 'Thu thập thông tin đăng ký doanh nghiệp', dataStatus: 'DATA_UPDATED', keyFields: ['MA_SO_DN'],
    fields: [F('MA_SO_DN', 'VARCHAR(13)'), F('TEN_DN', 'NVARCHAR(300)'), F('CCCD_NGUOI_DAI_DIEN', 'VARCHAR(12)'), F('DIA_CHI_TRU_SO', 'NVARCHAR(500)'), F('NGAY_THANH_LAP', 'DATE'), F('TINH_TRANG', 'NVARCHAR(100)')],
  },
  {
    id: 'ds-datdai', name: 'Giấy chứng nhận quyền sử dụng đất', sourceDb: 'CSDL Đất đai', group: 'Ngoài ngành', records: 0, processedAt: null,
    serviceName: 'Thu thập giấy chứng nhận quyền sử dụng đất', dataStatus: 'EMPTY', keyFields: ['SO_GCN'],
    fields: [F('SO_GCN', 'VARCHAR(20)'), F('CCCD_CHU_SU_DUNG', 'VARCHAR(12)'), F('DIA_CHI_THUA_DAT', 'NVARCHAR(500)'), F('DIEN_TICH', 'NUMBER(12)'), F('NGAY_CAP', 'DATE')],
  },
);

// Cột bảng đích: [tên, kiểu, cột nguồn, 'key' nếu là khóa chính]
type ColDef = [string, string, ColumnRef, 'key'?];
interface ExtraBase {
  id: string; code: string; name: string; description: string; status: MergeStatus; dataStatus: CollectDataStatus;
  targetDbId: string; targetTable: string; cols: ColDef[]; filters?: WhereCondition[]; orderBy?: OrderByItem[];
  rules?: Record<string, SourceRule[]>; dataCount: number; schedule: string; createdBy: string; createdAt: string;
  lastRun?: MergeConfig['lastRun'];
}
const newCols = (cols: ColDef[]): MergeTargetColumn[] => cols.map(([name, type, , key]) => ({ name, type, ...(key ? { isKey: true } : { nullable: true }) }));
const mapCols = (cols: ColDef[]) => Object.fromEntries(cols.filter(c => !c[3]).map(([name, , ref]) => [name, { mode: 'column' as const, columns: [ref], value: '' }]));
const keyOf = (cols: ColDef[]) => cols.find(c => c[3]);
const common = (o: ExtraBase) => ({
  id: o.id, code: o.code, name: o.name, description: o.description, status: o.status, dataStatus: o.dataStatus,
  targetDbId: o.targetDbId, targetTable: o.targetTable, newTableColumns: newCols(o.cols), mappings: mapCols(o.cols),
  targetKey: keyOf(o.cols) ? { mode: 'column' as const, column: keyOf(o.cols)![2] } : { mode: 'auto' as const, column: '' },
  filters: o.filters || [], orderBy: o.orderBy || [], duplicateRule: 'keep_old' as const, duplicateTimeColumn: '', sourcePriority: [],
  dataCount: o.dataCount, schedule: o.schedule, createdBy: o.createdBy, createdAt: o.createdAt, lastRun: o.lastRun,
});
const mkJoin = (o: ExtraBase & { base: string; joins: { table: string; type?: JoinType; on: [ColumnRef, string]; extra?: [string, string][] }[] }): MergeConfig => ({
  ...common(o),
  duplicateRule: 'keep_old',
  sources: [o.base, ...o.joins.map(j => j.table)].map(id => ({ datasetId: id, rules: o.rules?.[id] })),
  combineType: 'join', baseTable: o.base, unionAll: true, unionColumns: [], sourceFilters: {},
  selectColumns: Array.from(new Set(o.cols.map(c => c[2]))),
  joins: o.joins.map((j, i) => ({
    id: `j${i + 1}`, type: j.type || 'left', table: j.table, oneToMany: 'latest',
    conditions: [
      { left: j.on[0], operator: '=', rightKind: 'column', right: colRef(j.table, j.on[1]), value: '', normalize: 'trim' },
      ...(j.extra || []).map(([f, v]) => ({ left: colRef(j.table, f), operator: '=' as const, rightKind: 'value' as const, right: '', value: v, normalize: 'none' as const })),
    ],
  })),
});
const mkUnion = (o: ExtraBase & { tables: string[]; unionCols: UnionColumn[]; sourceFilters?: Record<string, WhereCondition[]> }): MergeConfig => ({
  ...common(o),
  sources: o.tables.map(id => ({ datasetId: id, rules: o.rules?.[id] })),
  combineType: 'union', baseTable: '', joins: [], unionAll: true, unionColumns: o.unionCols, sourceFilters: o.sourceFilters || {}, selectColumns: [],
});
const U = (field: string) => colRef(UNION_OPERAND, field);
const rule = (id: string, kind: SourceRuleKind, field: string, extra: Partial<SourceRule> = {}): SourceRule => ({ id, kind, field, ...extra });

const lltp = 'ds-lltp', at = 'ds-antich', khtinh = 'ds-kethon-tinh', kh = 'ds-kethon-htdt', tdht = 'ds-thaydoiht', ncmc = 'ds-nhancmc';
const cc = 'ds-congchung', dn = 'ds-doanhnghiep', thads = 'ds-thads', ht = 'ds-huutri', hogd = 'ds-hogd', dd = 'ds-datdai', ctru = 'ds-cutru';
initialMergeConfigs.push(
  mkJoin({
    id: 'mc-5', code: 'HN_LY_LICH_TU_PHAP', name: 'Hợp nhất lý lịch tư pháp và án tích', description: 'Ghép phiếu lý lịch tư pháp với thông tin án tích theo số CCCD.',
    status: 'active', dataStatus: 'DATA_UPDATED', targetDbId: '1', targetTable: 'HS_LY_LICH_TU_PHAP',
    base: lltp, joins: [{ table: at, on: [colRef(lltp, 'SO_CCCD'), 'SO_CCCD'] }],
    cols: [['SO_PHIEU', 'VARCHAR2(20)', colRef(lltp, 'SO_PHIEU'), 'key'], ['CCCD', 'VARCHAR2(12)', colRef(lltp, 'SO_CCCD')], ['HO_TEN', 'NVARCHAR2(200)', colRef(lltp, 'HO_TEN')],
      ['NGAY_SINH', 'DATE', colRef(lltp, 'NGAY_SINH')], ['LOAI_PHIEU', 'VARCHAR2(10)', colRef(lltp, 'LOAI_PHIEU')], ['TOI_DANH', 'NVARCHAR2(300)', colRef(at, 'TOI_DANH')], ['MUC_AN', 'NVARCHAR2(200)', colRef(at, 'MUC_AN')]],
    filters: [{ field: colRef(lltp, 'NGAY_CAP'), operator: '>=', value: '01/01/2020' }], orderBy: [{ field: colRef(lltp, 'NGAY_CAP'), dir: 'desc' }],
    rules: {
      [lltp]: [rule('r-5-1', 'format', 'SO_CCCD', { operator: 'Đúng định dạng CCCD', action: 'Loại bỏ bản ghi lỗi' }), rule('r-5-2', 'convert', 'HO_TEN', { operator: 'Chuỗi ký tự', value: 'VIẾT HOA' }),
        rule('r-5-3', 'dedup', '', { keyFields: ['SO_PHIEU'], sorts: [{ field: 'NGAY_CAP', dir: 'desc' }] })],
      [at]: [rule('r-5-4', 'validity', 'MUC_AN', { operator: 'Khác (!=)', value: '', action: 'Đánh dấu cảnh báo' })],
    },
    dataCount: 5430, schedule: 'Hàng ngày 02:00', createdBy: 'Nguyễn Văn A', createdAt: '28/10/2026 08:30', lastRun: { at: '28/10/2026 02:00', result: 'success' },
  }),
  mkUnion({
    id: 'mc-6', code: 'HN_KET_HON_TOAN_QUOC', name: 'Hợp nhất đăng ký kết hôn toàn quốc', description: 'Gộp đăng ký kết hôn từ Hộ tịch điện tử và hệ thống hộ tịch cấp tỉnh.',
    status: 'active', dataStatus: 'PROCESSING', targetDbId: '1', targetTable: 'HS_KET_HON',
    tables: [kh, khtinh],
    unionCols: [
      { name: 'MA_DANG_KY', refs: { [kh]: 'SO_DANG_KY', [khtinh]: 'ID' } }, { name: 'DINH_DANH_CHONG', refs: { [kh]: 'SO_DINH_DANH_CHONG', [khtinh]: 'MA_DINH_DANH_CHONG' } },
      { name: 'DINH_DANH_VO', refs: { [kh]: 'SO_DINH_DANH_VO', [khtinh]: 'MA_DINH_DANH_VO' } }, { name: 'NGAY_DANG_KY', refs: { [kh]: 'NGAY_DANG_KY', [khtinh]: 'NGAYDANGKY' } },
      { name: 'NOI_DANG_KY', refs: { [kh]: 'NOI_DANG_KY', [khtinh]: 'NOIDANGKY' } },
    ],
    cols: [['MA_DANG_KY', 'VARCHAR2(20)', U('MA_DANG_KY'), 'key'], ['DINH_DANH_CHONG', 'VARCHAR2(12)', U('DINH_DANH_CHONG')], ['DINH_DANH_VO', 'VARCHAR2(12)', U('DINH_DANH_VO')],
      ['NGAY_DANG_KY', 'DATE', U('NGAY_DANG_KY')], ['NOI_DANG_KY', 'NVARCHAR2(500)', U('NOI_DANG_KY')]],
    sourceFilters: { [khtinh]: [{ field: colRef(khtinh, 'MA_DINH_DANH_CHONG'), operator: 'not_null', value: '' }] },
    orderBy: [{ field: U('NGAY_DANG_KY'), dir: 'desc' }],
    rules: { [khtinh]: [rule('r-6-1', 'format', 'NGAYDANGKY', { operator: 'Đúng định dạng ngày dd/mm/yyyy', action: 'Gán giá trị rỗng (NULL)' })] },
    dataCount: 4920, schedule: 'Sau khi nguồn cập nhật', createdBy: 'Trần Thị Bình', createdAt: '25/10/2026 11:20', lastRun: { at: '27/10/2026 08:15', result: 'success' },
  }),
  mkJoin({
    id: 'mc-7', code: 'HN_THAY_DOI_HO_TICH', name: 'Thay đổi hộ tịch theo công dân', description: 'Ghép hồ sơ thay đổi, cải chính hộ tịch với thông tin công dân.',
    status: 'active', dataStatus: 'DATA_UPDATE_FAILED', targetDbId: '1', targetTable: 'HS_THAY_DOI_HO_TICH',
    base: tdht, joins: [{ table: cd, on: [colRef(tdht, 'SO_DINH_DANH'), 'SO_CCCD'] }],
    cols: [['SO_DANG_KY', 'VARCHAR2(20)', colRef(tdht, 'SO_DANG_KY'), 'key'], ['CCCD', 'VARCHAR2(12)', colRef(tdht, 'SO_DINH_DANH')], ['HO_TEN', 'NVARCHAR2(200)', colRef(cd, 'HO_TEN')],
      ['NOI_DUNG', 'NVARCHAR2(500)', colRef(tdht, 'NOI_DUNG_THAY_DOI')], ['DIA_CHI', 'NVARCHAR2(500)', colRef(cd, 'DIA_CHI_THUONG_TRU')], ['NGAY_DANG_KY', 'DATE', colRef(tdht, 'NGAY_DANG_KY')]],
    rules: { [tdht]: [rule('r-7-1', 'replace', 'NOI_DUNG_THAY_DOI', { operator: 'Rỗng (thiếu dữ liệu)', value: '', replaceWith: 'Không ghi nội dung' })] },
    dataCount: 812, schedule: 'Hàng ngày 03:00', createdBy: 'Lê Minh Châu', createdAt: '23/10/2026 09:10', lastRun: { at: '28/10/2026 03:00', result: 'failed' },
  }),
  mkJoin({
    id: 'mc-8', code: 'HN_NHAN_CHA_ME_CON', name: 'Nhận cha, mẹ, con kèm khai sinh', description: 'Ghép hồ sơ nhận cha, mẹ, con với hồ sơ khai sinh của con.',
    status: 'active', dataStatus: 'EMPTY', targetDbId: '1', targetTable: 'HS_NHAN_CHA_ME_CON',
    base: ncmc, joins: [{ table: ks, on: [colRef(ncmc, 'SO_DINH_DANH_CON'), 'SO_DINH_DANH'] }],
    cols: [['SO_DANG_KY', 'VARCHAR2(20)', colRef(ncmc, 'SO_DANG_KY'), 'key'], ['HO_TEN_CON', 'NVARCHAR2(200)', colRef(ncmc, 'HO_TEN_CON')], ['NGAY_SINH', 'DATE', colRef(ks, 'NGAY_SINH')],
      ['HO_TEN_CHA_ME', 'NVARCHAR2(200)', colRef(ncmc, 'HO_TEN_CHA_ME')], ['NOI_SINH', 'NVARCHAR2(500)', colRef(ks, 'NOI_SINH')]],
    dataCount: 0, schedule: 'Thủ công', createdBy: 'Phạm Quốc Dũng', createdAt: '28/10/2026 10:05',
  }),
  mkJoin({
    id: 'mc-9', code: 'HN_CONG_CHUNG_DN', name: 'Hợp đồng công chứng của doanh nghiệp', description: 'Ghép hợp đồng công chứng với doanh nghiệp theo người đại diện.',
    status: 'inactive', dataStatus: 'DATA_UPDATED', targetDbId: '2', targetTable: 'FACT_CONG_CHUNG_DN',
    base: cc, joins: [{ table: dn, type: 'inner', on: [colRef(cc, 'CCCD_BEN_A'), 'CCCD_NGUOI_DAI_DIEN'], extra: [['TINH_TRANG', 'Đang hoạt động']] }],
    cols: [['SO_CONG_CHUNG', 'VARCHAR2(20)', colRef(cc, 'SO_CONG_CHUNG'), 'key'], ['LOAI_HOP_DONG', 'NVARCHAR2(200)', colRef(cc, 'LOAI_HOP_DONG')], ['MA_SO_DN', 'VARCHAR2(13)', colRef(dn, 'MA_SO_DN')],
      ['TEN_DN', 'NVARCHAR2(300)', colRef(dn, 'TEN_DN')], ['NGAY_CONG_CHUNG', 'DATE', colRef(cc, 'NGAY_CONG_CHUNG')], ['TO_CHUC_CONG_CHUNG', 'NVARCHAR2(300)', colRef(cc, 'TO_CHUC_CONG_CHUNG')]],
    orderBy: [{ field: colRef(cc, 'NGAY_CONG_CHUNG'), dir: 'desc' }, { field: colRef(dn, 'TEN_DN'), dir: 'asc' }],
    rules: { [dn]: [rule('r-9-1', 'convert', 'TEN_DN', { operator: 'Chuỗi ký tự', value: 'Bỏ khoảng trắng thừa' })], [cc]: [rule('r-9-2', 'dedup', '', { keyFields: ['SO_CONG_CHUNG'], sorts: [{ field: 'NGAY_CONG_CHUNG', dir: 'desc' }, { field: 'TO_CHUC_CONG_CHUNG', dir: 'asc' }] })] },
    dataCount: 3215, schedule: 'Hàng tuần (Thứ 2 01:00)', createdBy: 'Trần Thị Bình', createdAt: '15/10/2026 14:00', lastRun: { at: '20/10/2026 01:00', result: 'success' },
  }),
  mkJoin({
    id: 'mc-10', code: 'HN_THADS_CONG_DAN', name: 'Người phải thi hành án theo công dân', description: 'Ghép vụ việc thi hành án dân sự với thông tin công dân.',
    status: 'inactive', dataStatus: 'EMPTY', targetDbId: '2', targetTable: 'FACT_THI_HANH_AN',
    base: thads, joins: [{ table: cd, on: [colRef(thads, 'CCCD_NGUOI_PHAI_THI_HANH'), 'SO_CCCD'] }],
    cols: [['MA_VU_VIEC', 'VARCHAR2(20)', colRef(thads, 'MA_VU_VIEC'), 'key'], ['CCCD', 'VARCHAR2(12)', colRef(thads, 'CCCD_NGUOI_PHAI_THI_HANH')], ['HO_TEN', 'NVARCHAR2(200)', colRef(cd, 'HO_TEN')],
      ['SO_TIEN', 'NUMBER(15)', colRef(thads, 'SO_TIEN_PHAI_THI_HANH')], ['TRANG_THAI', 'NVARCHAR2(100)', colRef(thads, 'TRANG_THAI')]],
    filters: [{ field: colRef(thads, 'TRANG_THAI'), operator: 'in', value: 'Đang thi hành; Chưa thi hành' }],
    dataCount: 0, schedule: 'Thủ công', createdBy: 'Lê Minh Châu', createdAt: '18/10/2026 16:45',
  }),
  mkJoin({
    id: 'mc-11', code: 'HN_HUU_TRI', name: 'Người hưởng lương hưu theo công dân', description: 'Ghép danh sách hưởng lương hưu với thông tin công dân phục vụ phân tích.',
    status: 'active', dataStatus: 'DATA_UPDATED', targetDbId: '2', targetTable: 'FACT_HUU_TRI',
    base: ht, joins: [{ table: cd, type: 'inner', on: [colRef(ht, 'CCCD'), 'SO_CCCD'] }],
    cols: [['MA_SO_BHXH', 'VARCHAR2(10)', colRef(ht, 'MA_SO_BHXH'), 'key'], ['CCCD', 'VARCHAR2(12)', colRef(ht, 'CCCD')], ['HO_TEN', 'NVARCHAR2(200)', colRef(cd, 'HO_TEN')],
      ['NGAY_SINH', 'DATE', colRef(cd, 'NGAY_SINH')], ['MUC_LUONG_HUU', 'NUMBER(12)', colRef(ht, 'MUC_LUONG_HUU')], ['DIA_CHI', 'NVARCHAR2(500)', colRef(cd, 'DIA_CHI_THUONG_TRU')]],
    orderBy: [{ field: colRef(ht, 'MUC_LUONG_HUU'), dir: 'desc' }],
    rules: { [ht]: [rule('r-11-1', 'validity', 'MUC_LUONG_HUU', { operator: 'Lớn hơn (>)', value: '0', action: 'Loại bỏ bản ghi lỗi' })] },
    dataCount: 2876, schedule: 'Hàng tháng (ngày 1, 00:30)', createdBy: 'Nguyễn Văn A', createdAt: '10/10/2026 10:00', lastRun: { at: '27/10/2026 00:30', result: 'success' },
  }),
  mkJoin({
    id: 'mc-12', code: 'HN_HO_GIA_DINH', name: 'Hộ gia đình và chủ hộ', description: 'Ghép hộ gia đình với thông tin công dân của chủ hộ, lưu trữ lịch sử.',
    status: 'active', dataStatus: 'DATA_UPDATED', targetDbId: '3', targetTable: 'LS_HO_GIA_DINH',
    base: hogd, joins: [{ table: cd, on: [colRef(hogd, 'SO_CCCD_CHU_HO'), 'SO_CCCD'] }],
    cols: [['MA_HO', 'VARCHAR2(20)', colRef(hogd, 'MA_HO'), 'key'], ['CCCD_CHU_HO', 'VARCHAR2(12)', colRef(hogd, 'SO_CCCD_CHU_HO')], ['HO_TEN_CHU_HO', 'NVARCHAR2(200)', colRef(cd, 'HO_TEN')],
      ['DIA_CHI', 'NVARCHAR2(500)', colRef(hogd, 'DIA_CHI')], ['SO_THANH_VIEN', 'NUMBER(3)', colRef(hogd, 'SO_THANH_VIEN')]],
    dataCount: 4100, schedule: 'Hàng ngày 04:00', createdBy: 'Phạm Quốc Dũng', createdAt: '12/10/2026 09:30', lastRun: { at: '28/10/2026 04:00', result: 'success' },
  }),
  mkJoin({
    id: 'mc-13', code: 'HN_DOANH_NGHIEP', name: 'Doanh nghiệp và người đại diện (nháp)', description: 'Đang cấu hình ghép doanh nghiệp với công dân là người đại diện.',
    status: 'draft', dataStatus: 'EMPTY', targetDbId: '2', targetTable: 'FACT_DOANH_NGHIEP',
    base: dn, joins: [{ table: cd, on: [colRef(dn, 'CCCD_NGUOI_DAI_DIEN'), 'SO_CCCD'] }],
    cols: [['MA_SO_DN', 'VARCHAR2(13)', colRef(dn, 'MA_SO_DN'), 'key'], ['TEN_DN', 'NVARCHAR2(300)', colRef(dn, 'TEN_DN')], ['HO_TEN_DAI_DIEN', 'NVARCHAR2(200)', colRef(cd, 'HO_TEN')]],
    dataCount: 0, schedule: 'Thủ công', createdBy: 'Trần Thị Bình', createdAt: '28/10/2026 15:40',
  }),
  mkJoin({
    id: 'mc-14', code: 'HN_DAT_DAI', name: 'Quyền sử dụng đất theo công dân (nháp)', description: 'Chờ nguồn Đất đai có dữ liệu thu thập.',
    status: 'draft', dataStatus: 'EMPTY', targetDbId: '3', targetTable: 'LS_DAT_DAI',
    base: dd, joins: [{ table: cd, on: [colRef(dd, 'CCCD_CHU_SU_DUNG'), 'SO_CCCD'] }],
    cols: [['SO_GCN', 'VARCHAR2(20)', colRef(dd, 'SO_GCN'), 'key'], ['HO_TEN', 'NVARCHAR2(200)', colRef(cd, 'HO_TEN')], ['DIEN_TICH', 'NUMBER(12)', colRef(dd, 'DIEN_TICH')]],
    dataCount: 0, schedule: 'Thủ công', createdBy: 'Lê Minh Châu', createdAt: '29/10/2026 08:15',
  }),
  mkUnion({
    id: 'mc-15', code: 'HN_DOI_TUONG_CHINH_SACH', name: 'Đối tượng chính sách và hưu trí', description: 'Gộp người có công và người hưởng lương hưu vào danh sách đối tượng hưởng trợ cấp.',
    status: 'active', dataStatus: 'DATA_UPDATE_FAILED', targetDbId: '2', targetTable: 'FACT_DOI_TUONG_TRO_CAP',
    tables: [ncc, ht],
    unionCols: [
      { name: 'MA_DOI_TUONG', refs: { [ncc]: 'MA_HO_SO', [ht]: 'MA_SO_BHXH' } }, { name: 'CCCD', refs: { [ncc]: 'SO_CCCD', [ht]: 'CCCD' } },
      { name: 'HO_TEN', refs: { [ncc]: '', [ht]: 'HO_TEN' } }, { name: 'MUC_HUONG', refs: { [ncc]: 'MUC_TRO_CAP', [ht]: 'MUC_LUONG_HUU' } },
    ],
    cols: [['MA_DOI_TUONG', 'VARCHAR2(12)', U('MA_DOI_TUONG'), 'key'], ['CCCD', 'VARCHAR2(12)', U('CCCD')], ['HO_TEN', 'NVARCHAR2(200)', U('HO_TEN')], ['MUC_HUONG', 'NUMBER(12)', U('MUC_HUONG')]],
    sourceFilters: { [ncc]: [{ field: colRef(ncc, 'MUC_TRO_CAP'), operator: '>', value: '0' }], [ht]: [{ field: colRef(ht, 'MUC_LUONG_HUU'), operator: '>', value: '0' }] },
    filters: [{ field: U('CCCD'), operator: 'not_null', value: '' }], orderBy: [{ field: U('MUC_HUONG'), dir: 'desc' }],
    dataCount: 5180, schedule: 'Hàng ngày 05:00', createdBy: 'Nguyễn Văn A', createdAt: '20/10/2026 13:25', lastRun: { at: '28/10/2026 05:00', result: 'failed' },
  }),
  mkJoin({
    id: 'mc-16', code: 'HN_LLTP_CONG_DAN', name: 'Lý lịch tư pháp theo công dân', description: 'Ghép phiếu lý lịch tư pháp với thông tin cư trú của công dân – đang chạy lần đầu.',
    status: 'active', dataStatus: 'PROCESSING', targetDbId: '1', targetTable: 'HS_LLTP_CONG_DAN',
    base: lltp, joins: [{ table: cd, on: [colRef(lltp, 'SO_CCCD'), 'SO_CCCD'] }],
    cols: [['SO_PHIEU', 'VARCHAR2(20)', colRef(lltp, 'SO_PHIEU'), 'key'], ['HO_TEN', 'NVARCHAR2(200)', colRef(lltp, 'HO_TEN')], ['DIA_CHI', 'NVARCHAR2(500)', colRef(cd, 'DIA_CHI_THUONG_TRU')], ['QUE_QUAN', 'NVARCHAR2(500)', colRef(cd, 'QUE_QUAN')]],
    dataCount: 0, schedule: 'Sau khi nguồn cập nhật', createdBy: 'Phạm Quốc Dũng', createdAt: '28/10/2026 16:00',
  }),
  mkJoin({
    id: 'mc-17', code: 'HN_TAM_TRU', name: 'Tạm trú, tạm vắng theo công dân', description: 'Ngưng hoạt động do nguồn Tạm trú chưa có khóa chính.',
    status: 'inactive', dataStatus: 'DATA_UPDATE_FAILED', targetDbId: '3', targetTable: 'LS_TAM_TRU',
    base: cd, joins: [{ table: ctru, on: [colRef(cd, 'SO_CCCD'), 'SO_CCCD'] }],
    cols: [['CCCD', 'VARCHAR2(12)', colRef(cd, 'SO_CCCD'), 'key'], ['HO_TEN', 'NVARCHAR2(200)', colRef(cd, 'HO_TEN')], ['LOAI', 'NVARCHAR2(50)', colRef(ctru, 'LOAI')], ['DIA_CHI_TAM_TRU', 'NVARCHAR2(500)', colRef(ctru, 'DIA_CHI_TAM_TRU')]],
    dataCount: 1460, schedule: 'Hàng ngày 06:00', createdBy: 'Trần Thị Bình', createdAt: '05/10/2026 10:30', lastRun: { at: '26/10/2026 06:00', result: 'failed' },
  }),
);

// Lịch sử chạy: Chuyển đổi theo lịch / thủ công; có lần Bỏ qua (nguồn không có dữ liệu mới); lần cuối theo kết quả lần chạy gần nhất
const pad = (n: number) => String(n).padStart(2, '0');
const dateAt = (base: Date, daysBefore: number, time: string) => {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() - daysBefore);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${time}`;
};
let runSeq = 3200;
// Số bản ghi đã xử lý = thu thập trừ bản ghi bị loại bởi quy tắc Xử lý nguồn (nhiều quy tắc thì loại nhiều hơn)
const collectedOf = (id: string, k: number) => Math.max(0, (findDataset(id)?.records || 0) - k * 12);
const processedOf = (cfg: MergeConfig, id: string, k: number) => {
  const rules = cfg.sources.find(s => s.datasetId === id)?.rules?.length || 0;
  const c = collectedOf(id, k);
  return Math.max(0, c - (rules ? rules * 7 + (k * 5) % 23 : 0));
};
const perSourceOf = (cfg: MergeConfig, k: number, none: boolean) =>
  cfg.sources.map(s => ({ datasetId: s.datasetId, collected: collectedOf(s.datasetId, k), processed: none ? 0 : processedOf(cfg, s.datasetId, k) }));
// Union: cộng mọi nguồn; Join: theo bảng chính
const mergedOf = (cfg: MergeConfig, k: number) => cfg.combineType === 'union'
  ? cfg.sources.reduce((t, s) => t + processedOf(cfg, s.datasetId, k), 0)
  : processedOf(cfg, cfg.baseTable || cfg.sources[0]?.datasetId || '', k);
initialMergeConfigs.forEach((cfg, ci) => {
  if (!cfg.lastRun) return;
  // Cấu hình đã có lịch sử viết sẵn: chỉ bổ sung các lần chạy cũ hơn; chưa có dữ liệu thì không bổ sung
  const existing = mergeRunLogs.filter(r => r.configId === cfg.id);
  if (existing.length && cfg.dataCount === 0) return;
  const [d0, t0] = cfg.lastRun.at.split(' ');
  const [dd, mm, yy] = d0.split('/').map(Number);
  const base = new Date(yy, mm - 1, dd - (existing.length ? 2 : 0));
  const n = existing.length ? 14 : 6 + (ci % 9);
  const time = existing.length ? `${pad(1 + (ci % 6))}:00:00` : `${t0}:00`;
  const lastFails = cfg.lastRun.result === 'failed';
  for (let k = 0; k < n; k++) {
    const first = k === n - 1;
    const result: RunResult = k === 0 && !existing.length ? cfg.lastRun.result : k % 5 === 3 ? 'skipped' : 'success';
    const failed = result === 'failed';
    const skipped = result === 'skipped';
    mergeRunLogs.push({
      id: String(runSeq++), configId: cfg.id, activity: 'convert',
      createdAt: dateAt(base, k, time), startedAt: dateAt(base, k, time.replace(/:00$/, ':04')), endedAt: dateAt(base, k, time.replace(/:\d\d:00$/, m => first ? m.replace(/:(\d\d):00/, (_x, mi) => `:${pad((+mi + 5) % 60)}:12`) : m.replace(/:(\d\d):00/, (_x, mi) => `:${pad((+mi + 1) % 60)}:20`))),
      duration: failed ? '9 giây' : skipped ? '2 giây' : first ? '5 phút 08 giây' : '1 phút 16 giây', result,
      errorCode: failed ? (lastFails && cfg.id === 'mc-17' ? 'MERGE-KEY-001: Nguồn Tạm trú, tạm vắng chưa có khóa chính' : 'MERGE-SRC-503: Không kết nối được nguồn dữ liệu') : undefined,
      perSource: perSourceOf(cfg, k, failed || skipped),
      merged: failed || skipped ? 0 : mergedOf(cfg, k),
      createdBy: first ? cfg.createdBy : 'Hệ thống (lịch)',
    });
  }
});
// Lịch sử: mới nhất lên đầu
const runTime = (v: string) => { const [d, t = '00:00:00'] = v.split(' '); const [dd, mm, yy] = d.split('/'); return `${yy}${mm}${dd}${t.padEnd(8, ':00')}`; };
mergeRunLogs.sort((a, b) => runTime(b.createdAt).localeCompare(runTime(a.createdAt)));
