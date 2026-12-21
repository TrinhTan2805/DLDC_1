# Tài liệu Thống nhất Component Chung - Hệ thống DLDC

Tài liệu này quy định các tiêu chuẩn về giao diện (UI/UX) cho toàn bộ hệ thống DLDC, bao gồm font chữ, màu sắc, icon và các thành phần giao diện dùng chung nhằm đảm bảo tính nhất quán và trải nghiệm người dùng cao cấp.

> **Nguồn chuẩn (cập nhật 05/10/2026):** "Bộ quy chuẩn giao diện KDLDC-BTP" — lấy trang **Thiết lập thu thập** của hệ thống Bộ Tư pháp làm chuẩn (đo computed style). Khi tài liệu này và mã nguồn khác nhau, **lấy tài liệu này làm chuẩn**.
>
> **Quyết định đã chốt:**
> - Dùng **một màu xanh chính duy nhất `#155DFC`** (token `blue-600` của Tailwind v4 mà dự án đang dùng) cho nút chính, menu đang chọn, tab đang chọn, liên kết, focus. Không dùng `#155dfc`, `#135DFF`.
> - **Chữ dài trong bảng: cắt chữ (`…`) trên một dòng, hover hiển thị toàn bộ bằng tooltip** (mục 5.3.1).
>
> **Lưu ý Tailwind v4:** mã màu của token khác Tailwind v3 (VD `blue-600` = `#155DFC`, `slate-500` ≈ `#62748E`). Với các màu cần khớp chính xác mã hex ở bảng dưới, dùng giá trị tùy biến `[#...]` hoặc biến CSS ở mục 7.

---

## 1. Hệ thống Typography (Font & Chữ)

Hệ thống sử dụng bộ font **Inter** cho **mọi phần tử**. Cỡ chữ nền là **13px**, chữ phụ **12px**.

| Thành phần | Cỡ chữ (Size) | Trọng số (Weight) | Màu sắc | Ghi chú |
| :--- | :--- | :--- | :--- | :--- |
| **Tiêu đề trang (H1)** | **20px**, cao dòng 32px | **Bold (700)** | **`#2A0F0F`** | Tiêu đề trang / tiêu đề khối nội dung chính ( 06/10/2026) |
| **Tiêu đề modal** | 16px | **Semibold (600)** | `#020817` | Tiêu đề header của modal / dialog — giữ 16px; độ đậm 600 ( 09/10/2026) |
| **Tiêu đề phụ (H2)** | 14px | Medium (500) | `#020817` | Tiêu đề khối/section **và tiêu đề nhóm** trong khối ( 07/10/2026: bỏ H3 13px). Tiêu đề khối có vạch xanh `#155DFC` bên trái (`SECTION_TITLE`); tiêu đề nhóm không có vạch (`GROUP_TITLE`) |
| **Văn bản nội dung (P)** | 13px | Regular (400) | `#020817` | Cỡ chữ mặc định |
| **Tên hệ thống (logo)** | 13px | Semibold (600) | `#020817` | Sidebar |
| **Dòng phụ dưới logo** | 12px | Regular (400) | `#64748B` | Sidebar |
| **Menu sidebar** | 12px | 400 (đang chọn: **500**) | **`#000000`** (đen —  09/10/2026; đang chọn: **`#155DFC`**) | Mục 5.18 |
| **Breadcrumb** | 12px | Regular (400) | `#020817` | Mục 5.15 |
| **Tab nội dung** | 14px | Semibold (600) | Đang chọn `#155DFC`, thường `#64748B` | Mục 5.9 |
| **Nhãn thẻ thống kê** | 16px | Regular (400) | `#64748B` | Mục 5.6.1 |
| **Số thẻ thống kê** | 16px | Semibold (600) | `#0F172A` | Mục 5.6.1 |
| **Nút bấm** | 13px | Medium (500) | Theo loại nút | Mục 5.1 |
| **Tiêu đề cột bảng (`th`)** | 13px | **Bold (700)** | `#000000` | Mục 5.3 |
| **Ô bảng (`td`)** | 13px | Regular (400) | `#000000` | Mục 5.3 |
| **Badge** | 13px | Regular (400) | Theo loại badge | Mục 5.8 |
| **Nhãn trường** (form Thêm mới/Chỉnh sửa **và** tên trường ở Xem chi tiết) | 13px | **Semibold (600)** | `#020817` | Một kiểu chung — mục 5.2, 5.17; độ đậm 600 ( 09/10/2026) |
| **Ô nhập liệu / Giá trị trường** | 13px | Regular (400) | `#020817` | Mục 5.2, 5.17 |
| **Nhãn trong vùng bộ lọc** | 13px | Semibold (600) | `#0E0D0D` | Theo trang chuẩn BTP — mục 5.19 |
| **Chú thích (Small)** | 12px | Regular (400) | `#64748B` | Mô tả nhỏ |
| **Liên kết (Link)** | 13px | Medium (500) | `#155DFC` | Hyperlink |

**Font Family:** `Inter, system-ui, sans-serif`

**Quy tắc bắt buộc:** `button`, `input`, `select`, `textarea` phải kế thừa font từ thẻ cha (`font-family: inherit`). Không để nút/ô nhập rơi về font mặc định của trình duyệt (VD Arial).

---

## 2. Hệ thống Màu sắc (Color System)

Màn hình mới **chỉ dùng các màu trong bảng dưới**, không dùng mã màu rời.

### 2.1. Màu theo vai trò

| Vai trò | Mã màu | Màu thực tế | Token Tailwind (v4) | Dùng cho |
| :--- | :--- | :---: | :--- | :--- |
| **Primary (xanh chính)** | `#155DFC` | <img src="https://placehold.co/24x24/155dfc/155dfc.png" alt="Primary" style="border-radius:4px" /> | `blue-600` | Nút chính, menu đang chọn, tab đang chọn, liên kết, focus |
| **Nền menu đang chọn** | `#EAF3FF` | <img src="https://placehold.co/24x24/eaf3ff/eaf3ff.png" alt="Active bg" style="border-radius:4px; border: 1px solid #e2e8f0" /> | `[#EAF3FF]` | Hàng menu đang chọn |
| **Tiêu đề trang** | `#2A0F0F` | <img src="https://placehold.co/24x24/2a0f0f/2a0f0f.png" alt="Page title" style="border-radius:4px" /> | `[#2A0F0F]` | Tiêu đề trang H1 (mục 1) |
| **Chữ chính (Foreground)** | `#020817` | <img src="https://placehold.co/24x24/020817/020817.png" alt="Foreground" style="border-radius:4px" /> | `[#020817]` | Breadcrumb, input, nội dung (chữ menu sidebar dùng `#000000` — mục 1) |
| **Chữ đậm** | `#0F172A` | <img src="https://placehold.co/24x24/0f172a/0f172a.png" alt="Strong" style="border-radius:4px" /> | `[#0F172A]` | Số thống kê, tiêu đề |
| **Chữ nút viền** | `#334155` | <img src="https://placehold.co/24x24/334155/334155.png" alt="Outline text" style="border-radius:4px" /> | `[#334155]` | Nút outline |
| **Chữ cấp cha / icon** | `#475569` | <img src="https://placehold.co/24x24/475569/475569.png" alt="Secondary text" style="border-radius:4px" /> | `[#475569]` | Icon chuông, icon nút trắng (hàng menu cha nay dùng `#000000` — mục 1) |
| **Chữ phụ (Muted)** | `#64748B` | <img src="https://placehold.co/24x24/64748b/64748b.png" alt="Muted" style="border-radius:4px" /> | `[#64748B]` | Nhãn thẻ, dòng phụ, tab thường |
| **Chữ bảng** | `#000000` | <img src="https://placehold.co/24x24/000000/000000.png" alt="Table text" style="border-radius:4px" /> | `black` | `th`, `td` |
| **Nền trắng** | `#FFFFFF` | <img src="https://placehold.co/24x24/ffffff/ffffff.png" alt="White" style="border-radius:4px; border: 1px solid #e2e8f0" /> | `white` | Sidebar, header, thẻ, hàng bảng |
| **Nền nhạt** | `#F8FAFC` | <img src="https://placehold.co/24x24/f8fafc/f8fafc.png" alt="Subtle" style="border-radius:4px; border: 1px solid #e2e8f0" /> | `[#F8FAFC]` | Header bảng, badge Rỗng |
| **Viền** | `#E2E8F0` | <img src="https://placehold.co/24x24/e2e8f0/e2e8f0.png" alt="Border" style="border-radius:4px" /> | `[#E2E8F0]` | Header, thẻ, nút icon, ô nhập |
| **Viền đậm** | `#CBD5E1` | <img src="https://placehold.co/24x24/cbd5e1/cbd5e1.png" alt="Border strong" style="border-radius:4px" /> | `[#CBD5E1]` | Nút outline |
| **Đường kẻ hàng bảng** | `#E0E0E0` | <img src="https://placehold.co/24x24/e0e0e0/e0e0e0.png" alt="Row border" style="border-radius:4px" /> | `[#E0E0E0]` | Viền dưới mỗi hàng bảng |
| **Nhãn bộ lọc** | `#0E0D0D` | <img src="https://placehold.co/24x24/0e0d0d/0e0d0d.png" alt="Filter label" style="border-radius:4px" /> | `[#0E0D0D]` | Nhãn trên ô lọc (mục 5.19) |
| **Phân trang** | `#555555` · `#F0F0F0` · `#E6F4FF` · `#0091FF` | <img src="https://placehold.co/24x24/e6f4ff/0091ff.png" alt="Pagination" style="border-radius:4px; border: 1px solid #e2e8f0" /> | `[#…]` | Chữ khối phân trang · nền nút trang / ô chọn số dòng · nền + chữ trang hiện tại (mục 5.14) |
| **Xanh lá nút (Success)** | `#10B981` (hover `#059669`) | <img src="https://placehold.co/24x24/10b981/10b981.png" alt="Emerald" style="border-radius:4px" /> | `[#10B981]` | Nút Tìm kiếm, Phê duyệt, Hoạt động / Kích hoạt / Mở khóa (mục 5.1.1) |
| **Xám nút Hủy** | `#6C757D` (hover `#5A6268`) | <img src="https://placehold.co/24x24/6c757d/6c757d.png" alt="Cancel" style="border-radius:4px" /> | `[#6C757D]` | Nút Hủy / Hủy bỏ (mục 5.1.1) |

### 2.2. Màu trạng thái

| Tên màu | Mục đích sử dụng | Màu thực tế | Mã màu |
| :--- | :--- | :---: | :--- |
| **Destructive** | Nút xóa, lỗi | <img src="https://placehold.co/24x24/dc2626/dc2626.png" alt="Destructive" style="border-radius:4px" /> | `#DC2626` |
| **Success** | Thông báo thành công | <img src="https://placehold.co/24x24/16a34a/16a34a.png" alt="Success" style="border-radius:4px" /> | `#16A34A` |
| **Warning** | Lưu ý | <img src="https://placehold.co/24x24/ca8a04/ca8a04.png" alt="Warning" style="border-radius:4px" /> | `#CA8A04` |

> Màu nền trang (vùng ngoài nội dung) **chưa xác nhận** ở trang chuẩn.

---

## 3. Hệ thống Icon Chung (Lucide Icons)

Sử dụng thư viện **Lucide React** cho toàn bộ icon. **Hình icon chuẩn** *(artifact Chuẩn màu nút bấm, 15/12/2026)*: Xem `Eye` · Sửa `SquarePen` · Xóa `Trash2` (thùng rác có 2 vạch) · Lịch sử `History` · Tải xuống `Download` · Sao chép `Copy` · Đóng `X`. **Không dùng** thùng rác không vạch (`Trash`), bút chì `Pencil` / `Pen` / `Edit2` cho các thao tác này.

**Màu icon của nút chỉ có icon** (cột Thao tác, thanh công cụ, form) đi theo **nhóm hành động**, xác định từ **tooltip / nhãn** của nút — xem bảng 8 nhóm ở mục 5.3.2. Icon nằm **trong nút có chữ** lấy màu chữ của nút đó (mục 5.1.1).

| Hành động | Tên Icon (Lucide) | Nhóm màu (mục 5.3.2) | Ghi chú |
| :--- | :--- | :--- | :--- |
| **Xem chi tiết** | `Eye` | Xem `#155DFC` | Xem thông tin chi tiết (read-only) |
| **Mapping / Ánh xạ** | `Layers` | Ánh xạ `#0D9488` | Xem luồng nguồn → đích |
| **Chỉnh sửa** | `SquarePen` | Sửa `#D97706` | Không dùng `Edit2` / `Pencil` |
| **Lịch sử / Nhật ký** | `History` | Lịch sử `#7C3AED` | |
| **Tải xuống / Xuất / Sao chép** | `Download` · `Copy` | Tải / Sao chép `#0891B2` | |
| **Phê duyệt / Gửi / Trình duyệt** | `CheckCircle` · `Send` | Duyệt / Kích hoạt `#059669` | |
| **Kích hoạt / Mở khóa / Chạy** | `Power` · `Unlock` · `Play` | Duyệt / Kích hoạt `#059669` | Nút bật/tắt đang **tắt** |
| **Xóa / Từ chối / Khóa / Dừng** | `Trash2` · `Ban` · `Lock` · `Pause` | Xóa / Dừng `#DC2626` | Nút bật/tắt đang **chạy** |
| **Làm mới / Cấu hình / Phân quyền / `⋯` / Mở rộng** | `RefreshCw` · `Settings` · `MoreVertical` · `ChevronDown` | Khác `#475569` | |
| **Đóng (X) · hiện/ẩn · trợ giúp** | `X` · `Eye`/`EyeOff` · `HelpCircle` | Tiện ích `#64748B` (hover nền `#F1F5F9`) | Nút X góc hộp thoại (G12, G24) |
| **Thêm nhanh** | `Plus` | theo màu nút chứa nó | Nút "Thêm mới" xanh đặc; "Thêm trường / dòng" viền xanh |
| **Tìm kiếm / Lọc** | `Search` · `Filter` | Tìm kiếm: icon trắng trên nền `#10B981`; Bộ lọc: `#475569` | Mục 5.19 |

---

## 4. Hệ thống Nền tảng (Foundations)

### 4.1. Hệ thống Khoảng cách (Spacing System)
Quy định các bước nhảy khoảng cách (padding, margin, gap) theo bội số của 4 để đảm bảo UI không bị lộn xộn và có tính nhất quán cao.

- **4px (xs):** Dùng cho khoảng cách cực nhỏ.
- **8px (sm):** Dùng cho khoảng cách nhỏ.
- **12px (md):** Dùng cho padding nhỏ.
- **16px (lg):** Mặc định cho padding chung.
- **24px (xl):** Dùng cho khoảng cách lớn.
- **32px (2xl):** Dùng cho khoảng cách rất lớn.

**Ví dụ hiển thị:**
<div style="display: flex; gap: 16px; margin-top: 8px;">
  <div style="display: flex; flex-direction: column; gap: 8px; align-items: center;"><div style="width: 32px; height: 32px; background: #e2e8f0; padding: 4px;"><div style="width: 100%; height: 100%; background: #155dfc;"></div></div><span style="font-size: 12px;">4px</span></div>
  <div style="display: flex; flex-direction: column; gap: 8px; align-items: center;"><div style="width: 32px; height: 32px; background: #e2e8f0; padding: 8px;"><div style="width: 100%; height: 100%; background: #155dfc;"></div></div><span style="font-size: 12px;">8px</span></div>
  <div style="display: flex; flex-direction: column; gap: 8px; align-items: center;"><div style="width: 32px; height: 32px; background: #e2e8f0; padding: 12px;"><div style="width: 100%; height: 100%; background: #155dfc;"></div></div><span style="font-size: 12px;">12px</span></div>
</div>

### 4.2. Hệ thống Z-index (Z-index Scale)
Quy định để tránh lỗi đè component khi hệ thống phức tạp (VD: Dropdown bị che bởi Header).

| Thành phần | Giá trị Z-index | Ghi chú |
| :--- | :--- | :--- |
| **Base** | `0` | Các thành phần cơ bản trên trang |
| **Dropdown / Popover** | `10` | Menu thả xuống |
| **Sticky Header / Navbar** | `50` | Thanh điều hướng cố định |
| **Modal / Dialog / Drawer** | `100` | Hộp thoại nổi lên giữa màn hình |
| **Toast / Notification** | `200` | Thông báo |
| **Tooltip** | `300` | Ghi chú khi hover |

### 4.3. Bo góc (Border Radius)

| Mức | Giá trị | Class Tailwind | Dùng cho |
| :--- | :--- | :--- | :--- |
| **Nút / ô nhập** | 8px | `rounded-lg` | Nút bấm, nút icon, input, select, textarea |
| **Hàng menu** | 10px | `rounded-[10px]` | Hàng menu sidebar |
| **Thẻ / badge** | 16px | `rounded-2xl` (thẻ), `rounded-full` hoặc `rounded-2xl` (badge cao 26px) | Thẻ thống kê, badge |
| **Tab, header, sidebar, ô bảng** | 0 | — | — |

> Trong `src/index.css`, `--radius: .5rem` ⇒ `rounded-lg` = 8px, `rounded-xl` = 12px; `rounded-2xl` cố định 16px.

### 4.4. Khung trang (Layout)

| Khu vực | Quy chuẩn |
| :--- | :--- |
| **Sidebar** | Rộng **250px**, nền `#FFFFFF`. Logo trên cùng: tên hệ thống 13px/600 kèm dòng phụ 12px `#64748B` (mục 5.18) |
| **Header** | Cao **64px**, nền trắng, viền dưới 1px `#E2E8F0`. Bên phải có nút chuông 40×40 tròn kèm số đếm |
| **Breadcrumb** | 12px, dạng `Quản lý thu thập / Thiết lập thu thập` (mục 5.15) |
| **Tab** | Nằm trong vùng nội dung, dưới breadcrumb (mục 5.9) |
| **Thẻ thống kê** | Một hàng 4 thẻ (mục 5.6.1) |
| **Thanh công cụ** | Thứ tự: nút icon → **Thêm mới** → các nút viền (VD Tham số API, Giám sát) → **Kết xuất**. Khoảng cách giữa các nút 6–8px (`gap-2`) |
| **Bảng dữ liệu** | Dưới thanh công cụ, rộng hết vùng nội dung; bảng rộng hơn khung thì cuộn ngang (mục 5.3) |

---

## 5. Các Component Chung (Common Components)

Dưới đây là danh sách các component đã được xây dựng và cần tuân thủ thống nhất:

### 5.1. Nút bấm (Button)
Mọi nút: chữ **13px / Medium (500)**, bo góc **8px**, kế thừa font Inter. Nút chữ cao **40px**, padding 8×16. Nút icon: **vừa 32×32 / icon 16px** (mặc định — cột Thao tác, nút X hộp thoại, mọi nút icon khác), **nhỏ 24×24 / bo 6px / icon 14px** (nút gỡ trong chip / dòng file / ô nhập, mũi tên cây), **lớn 40×40 / icon 18px** (nút icon có viền đứng cạnh ô nhập cao 40px: Bộ lọc, Sao chép key, Làm mới key…).

> **Nguồn chuẩn màu:** artifact *Nhóm nút bấm KDL* (chốt 15/12/2026). **Nguyên tắc: mỗi nhãn nút chỉ một màu** — màu đi theo **chữ trên nút**, không theo màn hay ngữ cảnh. Khi chuẩn hóa **chỉ sửa màu, không sửa chữ** của nút.

**Bảng kiểu màu (mã kiểu dùng ở mục 5.1.1):**

| Mã | Kiểu | Bình thường | Hover | Token dùng chung (`collectionUi.tsx`) |
| :--- | :--- | :--- | :--- | :--- |
| **P** | Primary – xanh đặc | Nền `#155DFC`, chữ trắng | Nền `#1447E6` | `BTN_PRIMARY` |
| **SR** | Xanh lá đặc | Nền `#10B981`, chữ trắng | Nền `#059669` | `BTN_SUCCESS`, `SEARCH_BTN_CLS` |
| **E** | Đỏ đặc | Nền `#DC2626`, chữ trắng | Nền `#B91C1C` | `BTN_DESTRUCTIVE` |
| **GR** | Xám đặc (Hủy) | Nền `#6C757D`, chữ trắng | Nền `#5A6268` | `BTN_CANCEL` |
| **N** | Viền xám | Nền trắng, viền `#CBD5E1`, chữ `#334155` | Nền `#F8FAFC`, viền `#94A3B8` | `BTN_OUTLINE` |
| **O** | Viền xanh | Nền trắng, viền + chữ `#155DFC` | Viền + chữ `#1447E6` | `BTN_OUTLINE_BLUE` |
| **T** | Chữ xanh (không viền) | Trong suốt, chữ `#155DFC` | Nền `#F1F5F9` | `BTN_LINK` |
| **Icon** | Nút chỉ có icon | Trong suốt, màu icon theo **8 nhóm** (mục 5.3.2) | Nền nhạt **cùng tông**, icon giữ màu | `rowIconCls(nhãn)`, `RowIconAction`, `ActionIconButton` |
| **IX** | Icon tiện ích (X đóng, hiện/ẩn, trợ giúp) | Trong suốt, icon `#64748B` | Nền `#F1F5F9` | `BTN_GHOST_ICON`, `BTN_ICON_CLOSE` |
| **Icon outline** | Bộ lọc nâng cao, nút icon nền trắng 40×40 | Nền trắng, viền `#CBD5E1`, icon `#475569` | Nền `#F8FAFC` | Đang mở: nền `#EAF3FF`, viền `#BFDBFE`, icon `#155DFC` |
| **Chuông** | Header | Trong suốt, tròn, icon `#475569` | Nền `#F1F5F9` | — |

**Quy tắc trạng thái (bắt buộc):**
- **Nút bị vô hiệu:** nền `#F1F5F9`, chữ `#94A3B8`, viền `#E2E8F0` (nút chữ) · **icon `#94A3B8`** (nút icon) — mọi loại nút dùng chung một kiểu, con trỏ `not-allowed`, không hover. **Không dùng `opacity-50`** (nút trắng làm mờ vẫn trông như nút bấm được).
- Nút bấm được luôn có phản hồi hover.
- Trạng thái đang chọn / đang mở dùng tông xanh (`#EAF3FF` / `#155DFC`) để không nhầm với vô hiệu.
- Focus bàn phím: viền 2px `#155DFC` (`focus-visible:ring-2`). Mỗi màn hình chỉ **một** nút Primary; "Thêm mới" đứng đầu nhóm nút hành động *(đề xuất)*.

#### 5.1.1. Màu nút theo nhãn (G01 – G24)

| Nhóm | Nhãn nút | Kiểu |
| :--- | :--- | :--- |
| **G01 Lưu** | Lưu · Cập nhật · Lưu cấu hình · Lưu thay đổi | **P** |
| | Lưu tạm · Lưu nháp *(chốt phương án B, 15/12/2026)* | **O** |
| **G02 Xác nhận** | Xác nhận · Đồng ý — **luôn xanh**, ở mọi hộp thoại | **P** |
| **G03 Gửi** | Gửi · Gửi yêu cầu · Gửi lại | **P** |
| **G04 Phê duyệt** | Gửi duyệt · Trình duyệt · Công khai | **P** |
| | Phê duyệt | **SR** |
| | Từ chối · Hủy công khai · Hủy phê duyệt — mọi nơi | **E** |
| **G05 Trạng thái** | Khóa · Ngừng hoạt động · Dừng · Thu hồi — mọi nơi | **E** |
| | Hoạt động · Kích hoạt · Mở khóa | **SR** |
| **G06 Thêm** | Thêm mới (bản ghi) | **P** |
| | Thêm trường · Thêm dòng (trong form) | **O** |
| **G07 Sửa** | Chỉnh sửa (nút chữ) | **N** |
| **G08 Xóa** | Xóa — mọi nơi (thanh công cụ và hộp thoại); nhãn có sẵn động từ nguy hiểm ("Xác nhận xóa") theo màu đỏ | **E** |
| **G09 Xem** | Xem chi tiết (nút chữ) | **N** |
| **G10 Lịch sử** | Lịch sử · Thiết lập lịch sử (nút chữ) | **N** |
| **G11 Hủy / Đóng** | Hủy · Hủy bỏ *(đã chốt)* | **GR** |
| | Đóng · Quay lại · Trở về | **N** |
| **G12 Nút X** | X góc trên hộp thoại | **IX** |
| **G13 Tìm kiếm / Lọc** | Bộ lọc · Lọc · Sắp xếp · Làm mới bộ lọc | **N** |
| | Tìm kiếm *(đã chốt)* | **SR** |
| | Áp dụng · Truy xuất | **P** |
| | + Điều kiện · + Gom nhóm · Xóa bộ lọc | **T** |
| **G14 Làm mới** | Làm mới · Tải lại | **N** |
| **G15 Xuất file** | Xuất file · Kết xuất · Xuất Excel / PDF · Tải xuống trên thanh công cụ *(chốt phương án B, 15/12/2026)* | **N** |
| | Ngoại lệ: nút xác nhận cuối popup **chỉ để** xuất file | **P** |
| | Tải xuống file đính kèm / file mẫu | **T** |
| **G16 Tải lên** | Tải lên · Chọn file | **O** |
| **G17 Sao chép** | Sao chép (nút chữ) | **N** |
| **G18 Cấu hình** | Cấu hình · Phân quyền · Thành viên | **N** |
| **G19 Tác vụ** | Tác vụ phụ: Kiểm tra kết nối · Thử lại · Nạp cấu trúc | **O** |
| | Tác vụ chính: Chạy · Đồng bộ · Sao lưu ngay | **P** |
| **G20 Bước** | Tiếp tục · Tiếp theo · Hoàn tất | **P** |
| | Quay lại bước | **N** |
| | ‹ Phần trước / Phần sau › (phân trang nội dung) | **T** |
| **G21 Toggle** | ToggleButton (ô chọn) | nền `rgba(21,93,252,.08)`, chữ `#155DFC` |
| **G23 Đăng nhập** | Đăng nhập · Đổi mật khẩu · Xác thực OTP | **P** |
| **G24 Tiện ích** | Thao tác khác `⋯` ngoài bảng, hiện/ẩn, trợ giúp | **IX** |

> "Thêm mới" (P) và "Thêm trường / Thêm dòng" (O) là 2 nhãn khác nhau nên 2 màu không vi phạm nguyên tắc.
> Popup xác nhận dùng component chung tự tô màu theo nhãn: `confirmBtnClass(nhãn)` và `cancelBtnClass(nhãn)` (mục 5.4.1).

**Class Tailwind chuẩn:**
```tsx
import { BTN_PRIMARY, BTN_OUTLINE, BTN_OUTLINE_BLUE, BTN_CANCEL, BTN_SUCCESS, BTN_DESTRUCTIVE, BTN_LINK } from '…/collection/collectionUi';
<button className={BTN_PRIMARY}>Thêm mới</button>        {/* P  */}
<button className={BTN_OUTLINE}>Kết xuất</button>         {/* N  */}
<button className={BTN_OUTLINE_BLUE}>Lưu nháp</button>    {/* O  */}
<button className={BTN_CANCEL}>Hủy</button>               {/* GR */}
<button className={BTN_SUCCESS}>Phê duyệt</button>        {/* SR */}
<button className={BTN_DESTRUCTIVE}>Xóa</button>          {/* E  */}
<button className={BTN_LINK}>+ Điều kiện</button>          {/* T  */}
```

**Ví dụ hiển thị:**
<div style="display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap; align-items: center;">
  <button style="background: #155dfc; color: white; height: 40px; padding: 8px 16px; border: none; border-radius: 8px; font-size: 13px; font-weight: 500;">Lưu</button>
  <button style="background: #10b981; color: white; height: 40px; padding: 8px 16px; border: none; border-radius: 8px; font-size: 13px; font-weight: 500;">Phê duyệt</button>
  <button style="background: #dc2626; color: white; height: 40px; padding: 8px 16px; border: none; border-radius: 8px; font-size: 13px; font-weight: 500;">Xóa</button>
  <button style="background: #6c757d; color: white; height: 40px; padding: 8px 16px; border: none; border-radius: 8px; font-size: 13px; font-weight: 500;">Hủy</button>
  <button style="background: white; color: #334155; height: 40px; padding: 8px 16px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 13px; font-weight: 500;">Kết xuất</button>
  <button style="background: white; color: #155dfc; height: 40px; padding: 8px 16px; border: 1px solid #155dfc; border-radius: 8px; font-size: 13px; font-weight: 500;">Lưu nháp</button>
  <button style="background: transparent; color: #155dfc; height: 40px; padding: 8px 12px; border: none; border-radius: 8px; font-size: 13px; font-weight: 500;">+ Điều kiện</button>
  <button style="background: #f1f5f9; color: #94a3b8; height: 40px; padding: 8px 16px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 13px; font-weight: 500; cursor: not-allowed;">Vô hiệu</button>
</div>

### 5.2. Ô nhập liệu (Input & Textarea)
- Chiều cao: **40px** — thống nhất cho **mọi ô nhập** (form Thêm mới/Chỉnh sửa, ô tìm kiếm, ô lọc, ô tìm menu), bằng chiều cao nút. Padding ngang **12px** (ô tìm kiếm trong trang 16px — mục 5.19).
- Chữ: 13px / Regular (400) / `#020817`.
- Bo góc: **8px** — *đề xuất, chưa xác nhận từ trang chuẩn*.
- Viền: 1px `#E2E8F0` — *đề xuất, chưa xác nhận từ trang chuẩn*.
- Trạng thái Focus: ring 2px màu primary `#155DFC`.
- **Nhãn trường:** 13px / **Semibold (600)** / `#020817` (đen), cách ô nhập 4px — **dùng chung một kiểu với tên trường ở màn Xem chi tiết** (mục 5.17).
- **Ô bị khóa (disabled / readOnly) — một kiểu chung cho form Thêm mới, Chỉnh sửa và màn Xem chi tiết** *( 09/10/2026)*: nền **`#F0F0F0`**, viền **`rgba(0,0,0,0.26)`**, **giá trị chữ đen `#000000`**, ô trống hiện placeholder `#94A3B8`, con trỏ `not-allowed` — **không dùng `opacity`**. Đã áp vào `INPUT_CLS` và `DateInput` dùng chung (không cần thêm `VIEW_FIELD_CLS` nữa, giữ hằng này để tương thích). *Trước đó form dùng chữ `#94A3B8`, nền `#F1F5F9` rồi `#F0F0F0`.*
- **Ô bị khóa ở màn Xem chi tiết** *(07/10/2026)*: **giá trị đã có hiển thị chữ đen `#000000`**; ô trống hiển thị **placeholder xám `#94A3B8`**, 13px / 400; nền `#F0F0F0` (như trang BTP hiển thị); viền `rgba(0,0,0,0.26)`. Code: ghép `VIEW_FIELD_CLS` (trong `collectionUi.tsx`) sau `INPUT_CLS` — `disabled:!text-[#000000] disabled:!bg-[#F0F0F0] disabled:!border-[rgba(0,0,0,0.26)] disabled:placeholder:text-[#94A3B8]`. Màn xem chi tiết mà ô không bị khóa sẵn → bọc form bằng `<fieldset disabled={isViewMode}>` để mọi ô nhận kiểu này. Ô giả lập bằng `div` (VD ô tệp đính kèm) theo cùng quy tắc: có giá trị → chữ đen, trống → chữ xám.
- **Trường bắt buộc (Required):** Nhãn đi kèm dấu sao đỏ `*` màu `#DC2626`. Khi có lỗi (validation), viền chuyển `#DC2626` và hiển thị thông báo lỗi 12px `#DC2626` bên dưới.
- **Cỡ chữ:** Nhãn và nội dung ô nhập đều 13px (theo bảng Typography mục 1).
- **Placeholder (chữ gợi ý) — một mã màu chung cho toàn hệ thống** *(09/10/2026)*: **`#94A3B8`**, 13px / Regular (400), áp cho mọi ô nhập / ô tìm kiếm / bộ lọc / form Thêm mới – Chỉnh sửa / modal và cả ô bị khóa ở màn Xem chi tiết. `<select>` đang ở lựa chọn rỗng (VD "-- Chọn ... --") hiển thị cùng màu placeholder.
  - **Cách áp dụng:** quy định đặt **một chỗ duy nhất** trong `src/index.css` (biến `--color-placeholder` + quy tắc `::placeholder`). **Không** đặt màu placeholder riêng trong từng màn (`placeholder:text-…`); muốn đổi màu toàn hệ thống chỉ sửa biến `--color-placeholder`. Phần tử tự dựng giả placeholder (VD ô chọn có tìm kiếm) dùng `text-[var(--color-placeholder)]`.
- Trạng thái lỗi/disabled **chưa đo** ở trang chuẩn — dùng quy định trên cho tới khi đo đủ.

**Class Tailwind chuẩn:**
```tsx
<label className="block text-[13px] font-semibold text-[#020817] mb-1">
  Tên dịch vụ <span className="text-[#DC2626]">*</span>
</label>
<input className="w-full h-10 px-3 border border-[#E2E8F0] rounded-lg text-[13px] text-[#020817] bg-white
  focus:outline-none focus:ring-2 focus:ring-blue-600
  disabled:bg-[#F0F0F0] disabled:border-[#E2E8F0] disabled:text-[#94A3B8] disabled:cursor-not-allowed" />
{/* Khi lỗi: thay border-[#E2E8F0] bằng border-[#DC2626] và hiển thị: */}
<p className="mt-1 text-[12px] text-[#DC2626]">Tên dịch vụ không được để trống</p>
```
- Textarea dùng cùng class nhưng thay `h-10` bằng `py-2` và đặt `rows`.
- Select dùng cùng class với input.

**Ví dụ hiển thị:**
<div style="margin-top: 8px; display: flex; gap: 16px; flex-wrap: wrap;">
  <div>
    <label style="display: block; font-size: 13px; font-weight: 500; margin-bottom: 4px; color: #020817;">Họ và tên</label>
    <input type="text" placeholder="Nhập họ và tên..." style="width: 100%; max-width: 350px; padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 13px; outline: none;" />
  </div>
  <div>
    <label style="display: block; font-size: 13px; font-weight: 500; margin-bottom: 4px; color: #64748b;">Mã định danh (Disabled)</label>
    <input type="text" value="ID_00123" disabled style="width: 100%; max-width: 350px; padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 13px; outline: none; background: #f0f0f0; color: #64748b; cursor: not-allowed; opacity: 0.8;" />
  </div>
  <div>
    <label style="display: block; font-size: 13px; font-weight: 500; margin-bottom: 4px; color: #dc2626;">Email <span style="color: #dc2626;">*</span></label>
    <input type="text" value="email-khong-hop-le" style="width: 100%; max-width: 350px; padding: 8px 12px; border: 1px solid #dc2626; border-radius: 8px; font-size: 13px; outline: none; background: #fef2f2;" />
    <span style="display: block; font-size: 12px; color: #dc2626; margin-top: 4px;">Email không đúng định dạng</span>
  </div>
</div>

**Minh họa trường bắt buộc và lỗi validation:**
![Ví dụ trường bắt buộc](temp_images/mandatory_input_example.png)

### 5.3. Bảng dữ liệu (Table)

| Thành phần | Quy chuẩn |
| :--- | :--- |
| **Tiêu đề cột (`th`)** | Nền `#F8FAFC`, cao **42px**, padding **13×12**, chữ **13px / Bold (700) / `#000000`**, chữ thường (không `uppercase`). **Bắt buộc in đậm ở mọi bảng.** Sticky khi bảng dài |
| **Ô dữ liệu (`td`)** | Padding **4×12**, chữ 13px / Regular (400) / `#000000` |
| **Hàng (`tr`)** | Cao **48px** (mỗi ô một dòng), nền trắng, đường kẻ dưới 1px **`#E0E0E0`**, hover nền `#F8FAFC` |
| **Chữ dài** | **Cắt chữ trên 1 dòng + tooltip khi hover** (mục 5.3.1). Không để ô xuống nhiều dòng |
| **Độ rộng** | Rộng hết vùng nội dung; nếu tổng cột rộng hơn khung thì **cuộn ngang** |
| **Định dạng** | Phiên bản `v1.0.2`; ngày `dd/MM/yyyy`, giờ `HH:mm:ss` xuống dòng dưới (mục 5.3.3) |
| **Cột hành động** | Cuối cùng bên phải, căn giữa; tối đa 3 nút — quy tắc chi tiết ở mục 5.3.2 |
| **Căn lề** | Theo kiểu dữ liệu của cột — mục 5.3.3 |

> Bảng Thiết lập thu thập — thứ tự cột: STT; Tên dịch vụ; Mã dịch vụ; Loại nguồn; Phương thức kết nối; Phiên bản; Hệ thống nguồn; Ngày tạo; Trạng thái dịch vụ; Trạng thái dữ liệu; Thao tác.

**Class Tailwind chuẩn:**
```tsx
<thead className="bg-[#F8FAFC] sticky top-0 z-10">
  <tr>
    <th className="h-[42px] px-3 py-[13px] text-left text-[13px] font-bold text-black whitespace-nowrap">Tên dịch vụ</th>
  </tr>
</thead>
<tbody>
  <tr className="h-12 bg-white border-b border-[#E0E0E0] hover:bg-[#F8FAFC]">
    <td className="px-3 py-1 text-[13px] text-black">API Hộ tịch</td>
  </tr>
</tbody>
```

**Ví dụ hiển thị:**
<div style="margin-top: 8px; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; max-width: 560px;">
  <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 13px; color: #000;">
    <thead style="background: #f8fafc;">
      <tr style="height: 42px;"><th style="padding: 13px 12px; font-weight: 700;">STT</th><th style="padding: 13px 12px; font-weight: 700;">Tên dịch vụ</th><th style="padding: 13px 12px; font-weight: 700;">Trạng thái</th><th style="padding: 13px 12px; font-weight: 700; text-align: right;">Thao tác</th></tr>
    </thead>
    <tbody>
      <tr style="height: 48px; border-bottom: 1px solid #e0e0e0;"><td style="padding: 4px 12px;">1</td><td style="padding: 4px 12px; max-width: 220px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="HTPLDNNVV_Thống kê kết quả triển khai công tác hỗ trợ pháp lý cho DNNVV tại cơ quan chuyên môn thuộc UBND cấp tỉnh">HTPLDNNVV_Thống kê kết quả triển khai công tác hỗ trợ pháp lý cho DNNVV tại cơ quan chuyên môn thuộc UBND cấp tỉnh</td><td style="padding: 4px 12px;"><span style="background: #f0fdf4; color: #15803d; border: 1px solid #dcfce7; padding: 2px 8px; border-radius: 16px; font-size: 13px;">Hoạt động</span></td><td style="padding: 4px 12px; text-align: right; color: #475569;">⋯</td></tr>
    </tbody>
  </table>
</div>

#### 5.3.1. Cắt chữ dài và Tooltip hiển thị đầy đủ
- Áp dụng cho mọi ô chứa chữ có thể dài (Tên dịch vụ, Hệ thống nguồn, Mô tả…).
- **Ô bảng:** hiển thị trên **1 dòng**, phần thừa cắt bằng dấu `…` (`truncate`), đặt `max-width` cho cột (VD Tên dịch vụ `max-w-[360px]`).
- **Khi hover:** hiện tooltip chứa **toàn bộ nội dung**, nằm **phía trên** ô, có mũi tên chỉ xuống ô.
- Chỉ hiện tooltip khi chữ thực sự bị cắt (khuyến nghị); không dùng thuộc tính `title` mặc định của trình duyệt vì không theo được kiểu dáng chuẩn.

| Thuộc tính tooltip | Giá trị |
| :--- | :--- |
| Nền | Xám đậm, hơi trong suốt — `rgba(71, 85, 105, 0.95)` (≈ `#475569`) |
| Chữ | 12px / Medium (500) / trắng, xuống dòng tự do |
| Padding / bo góc | 8×12 / 8px |
| Độ rộng tối đa | 480px |
| Vị trí / z-index | Phía trên ô, căn trái theo ô, mũi tên 6px / `z-[300]` (mục 4.2) |


**Class Tailwind chuẩn** (dùng `Tooltip` của shadcn/radix có sẵn trong `src/components/ui/tooltip.tsx`):
```tsx
<td className="px-3 py-1 text-[13px] text-black max-w-[360px]">
  <Tooltip>
    <TooltipTrigger asChild>
      <span className="block truncate">{service.name}</span>
    </TooltipTrigger>
    <TooltipContent side="top" align="start"
      className="max-w-[480px] bg-[#475569]/95 text-white text-[12px] font-medium px-3 py-2 rounded-lg">
      {service.name}
    </TooltipContent>
  </Tooltip>
</td>
```

**Ví dụ hiển thị:**
<div style="margin-top: 8px; position: relative; padding-top: 52px; max-width: 520px; font-size: 13px;">
  <div style="position: absolute; top: 0; left: 12px; max-width: 480px; background: rgba(71,85,105,0.95); color: #fff; font-size: 12px; font-weight: 500; padding: 8px 12px; border-radius: 8px;">HTPLDNNVV_Thống kê kết quả triển khai công tác hỗ trợ pháp lý cho DNNVV tại cơ quan chuyên môn thuộc UBND cấp tỉnh</div>
  <div style="height: 48px; display: flex; align-items: center; border-bottom: 1px solid #e0e0e0; background: #f8fafc; padding: 4px 12px;"><span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 420px;">HTPLDNNVV_Thống kê kết quả triển khai công tác hỗ trợ pháp lý cho DNNVV tại cơ quan chuyên môn thuộc UBND cấp tỉnh</span></div>
</div>

#### 5.3.2. Cột thao tác (Action Column) — xử lý khi có nhiều nút

**Vị trí:** luôn là cột **cuối cùng** bên phải, tiêu đề "Thao tác", nội dung **căn giữa**. Bảng cuộn ngang thì cột này **cố định bên phải** (`sticky right-0 bg-white`).

**Hiển thị:** các nút thao tác (kể cả nút `⋯`) **luôn hiển thị** trên mọi hàng — **không ẩn chờ hover**. Lý do: hover không dùng được trên thiết bị cảm ứng và làm giảm khả năng người dùng phát hiện thao tác.

**Quy tắc số lượng nút:**

| Số thao tác của một hàng | Cách hiển thị |
| :--- | :--- |
| **1 – 3** | Hiển thị **tất cả** dạng nút icon |
| **≥ 4** | Hiển thị **tối đa 2 nút icon** dùng nhiều nhất + **1 nút `⋯`** (`MoreVertical`) chứa các thao tác còn lại. Tổng cộng **không quá 3 nút** trên một hàng |

**Thứ tự ưu tiên khi chọn nút để ngoài** (từ trái sang phải):
1. **Xem chi tiết** (`Eye`) — luôn đứng đầu nếu có.
2. Thao tác nghiệp vụ dùng thường xuyên nhất của màn hình (VD: Sửa, Mapping chi tiết).
3. Các thao tác còn lại đưa vào menu `⋯`.

> **Không bao giờ để nút Xóa / thao tác không hoàn tác ra ngoài** khi có từ 4 thao tác trở lên — luôn đặt trong menu `⋯`.

**Nút icon trong bảng:**

| Thuộc tính | Giá trị |
| :--- | :--- |
| Kích thước | **32×32px** (vừa hàng cao 48px), icon **16px** (`w-4 h-4`) |
| Màu icon | Theo **nhóm hành động** (bảng 8 nhóm bên dưới), đọc từ tooltip |
| Hover / menu mở | Nền nhạt **cùng tông** của nhóm, icon **giữ nguyên màu** |
| Vô hiệu | Icon `#94A3B8`, không hover, tooltip ghi lý do |
| Bo góc | 8px (`rounded-lg`) |
| Khoảng cách giữa nút | 4px (`gap-1`) |
| Tooltip | **Bắt buộc**, ghi đúng tên thao tác (VD "Xem chi tiết"), kiểu tooltip mục 5.3.1 — không dùng `title` |

**Màu icon theo nhóm hành động** *(artifact Chuẩn màu nút bấm — đã chốt 15/12/2026, thay chuẩn 30/10/2026 "mọi icon cùng xám `#475569`")*. Áp cho nút **chỉ có icon**; nhóm xác định theo **tooltip / nhãn** (VD tooltip bắt đầu bằng Xóa / Từ chối / Khóa / Dừng → đỏ). Tooltip vẫn bắt buộc — màu chỉ giúp nhận nhanh, không thay chữ.

| Nhóm | Tooltip / hành động | Icon | Nền khi rê chuột | Tone (`ICON_TONE`) |
| :--- | :--- | :--- | :--- | :--- |
| **Xem** | Xem chi tiết · Xem trước · Xem dữ liệu · So sánh | `#155DFC` | `#EFF6FF` | `view` |
| **Ánh xạ dữ liệu** | Mapping/Chi tiết · Ánh xạ (tách màu khỏi Xem vì thường đứng cạnh nhau) | `#0D9488` | `#F0FDFA` | `map` |
| **Sửa** | Chỉnh sửa · Sửa · Rà soát · Đổi tên | `#D97706` | `#FFFBEB` | `edit` |
| **Lịch sử** | Lịch sử phiên bản · Lịch sử chỉnh sửa · Nhật ký · Lịch sử đồng bộ | `#7C3AED` | `#F5F3FF` | `history` |
| **Tải xuống / Sao chép** | Tải xuống · Tải về · Xuất · Sao chép | `#0891B2` | `#ECFEFF` | `download` |
| **Duyệt / Kích hoạt** | Phê duyệt · Gửi duyệt · Gửi · Hoạt động · Mở khóa · Chạy · Lưu (icon) · nút bật/tắt khi đang **tắt** | `#059669` | `#ECFDF5` | `approve` |
| **Xóa / Từ chối / Dừng** | Xóa · Từ chối · Hủy công khai · Khóa · Tạm dừng · Ngừng · Tạm ngưng · nút bật/tắt khi đang **chạy** | `#DC2626` | `#FEF2F2` | `danger` |
| **Khác** | Làm mới · Cấu hình · Phân quyền · Thao tác khác (`⋯`) · Mở rộng | `#475569` | `#F1F5F9` | `other` |

> Độ tương phản trên nền trắng (WCAG, theo artifact): cam `#D97706` 3,2:1 (thấp nhất) — mọi màu đạt mức 3:1 cho thành phần không phải chữ.

**Code dùng chung** (`pages/collection/collectionUi.tsx`): `ICON_TONE`, `iconTone(nhãn)`, `rowIconCls(nhãn, tone?)`; `RowIconAction` tự tô màu theo `label`; `ActionIconButton` (`common/`) tô theo `action`. Nút icon viết tay dùng `className={rowIconCls('Xem chi tiết')}`.

**Menu `⋯` (dropdown):**

| Thuộc tính | Giá trị |
| :--- | :--- |
| Khung | Rộng 224px (`w-56`), nền trắng, viền 1px `#E2E8F0`, bo 8px, bóng `shadow-lg`, mở căn **phải** (`align="end"`), z-index dropdown (mục 4.2) |
| Mục (item) | Cao 32px, padding 8×12, chữ **13px / 400 / `#020817`**, icon 16px `#475569` bên trái, cách chữ 8px |
| Nhóm | Khi ≥ 4 mục và thao tác thuộc **nhiều đối tượng** → chia nhóm theo đối tượng (VD "Dữ liệu", "Dịch vụ"). Nhãn nhóm 12px / 500 / `#64748B`, **không uppercase**; giữa các nhóm có đường phân cách 1px `#E2E8F0` |
| Thứ tự trong nhóm | Tạo / cập nhật → đổi trạng thái (Bật/Ngừng hoạt động) → **Xóa (cuối cùng)** |
| Mục nguy hiểm | Xóa / thao tác không hoàn tác: **chữ và icon `#DC2626`**, đặt cuối nhóm, **bắt buộc có modal xác nhận** (mục 5.4.1) |

**Thao tác không áp dụng theo trạng thái** (VD dịch vụ Bản nháp chưa thể "Cập nhật dữ liệu"):
- Nút icon bên ngoài: **giữ nguyên vị trí**, icon `#94A3B8`, `cursor-not-allowed`, không hover, tooltip ghi lý do (không dùng `opacity-50`).
- Mục trong menu `⋯`: hiển thị dạng **disabled** (mờ 50%) để người dùng biết thao tác tồn tại; không ẩn để thứ tự menu không đổi giữa các hàng.
- **Mục disabled trong menu phải ghi lý do ngay trong mục** (không dùng tooltip trong menu — theo GitHub Primer): dòng phụ **12px / 400 / `#64748B`** nằm dưới tên mục, VD "Cần cấu hình kết nối trước". Mục có dòng lý do được phép cao hơn 32px.

```tsx
<DropdownMenuItem disabled className="px-3 py-1.5 gap-2 text-[13px] text-[#020817] items-start">
  <RefreshCw className="w-4 h-4 mt-0.5 text-[#475569]" />
  <div className="flex flex-col">
    <span>Cập nhật dữ liệu</span>
    <span className="text-[12px] text-[#64748B]">Cần cấu hình kết nối trước</span>
  </div>
</DropdownMenuItem>
```

**Áp dụng cho màn Thiết lập thu thập (6 thao tác):**

| Vị trí | Thao tác | Icon |
| :--- | :--- | :--- |
| Ngoài 1 | Xem chi tiết | `Eye` |
| Ngoài 2 | Mapping chi tiết | `Layers` |
| Menu `⋯` — nhóm **Dữ liệu** | Tích hợp mới · Cập nhật dữ liệu · **Xóa dữ liệu thu thập** (đỏ) | `Plus` · `RefreshCw` · `Eraser` |
| Menu `⋯` — nhóm **Dịch vụ** | Ngừng hoạt động · **Xóa dịch vụ** (đỏ) | `Power` · `Trash2` |

**Class Tailwind chuẩn:**
```tsx
<td className="px-3 py-1 text-center sticky right-0 bg-white">
  <div className="inline-flex items-center justify-center gap-1">
    <Tooltip>
      <TooltipTrigger asChild>
        <button className={rowIconCls('Xem chi tiết')}>{/* text-[#155DFC] hover:bg-[#EFF6FF] */}
          <Eye className="w-4 h-4" />
        </button>
      </TooltipTrigger>
      <TooltipContent>Xem chi tiết</TooltipContent>
    </Tooltip>
    {/* ... nút icon thứ 2 ... */}
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className={ROW_ICON_BTN}>{/* nhóm Khác: text-[#475569] hover:bg-[#F1F5F9] */}
          <MoreVertical className="w-4 h-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 rounded-lg border border-[#E2E8F0] bg-white shadow-lg">
        <DropdownMenuLabel className="px-3 py-1 text-[12px] font-medium text-[#64748B]">Dữ liệu</DropdownMenuLabel>
        <DropdownMenuItem className="h-8 px-3 gap-2 text-[13px] text-[#020817]">
          <RefreshCw className="w-4 h-4 text-[#475569]" /> Cập nhật dữ liệu
        </DropdownMenuItem>
        <DropdownMenuItem className="h-8 px-3 gap-2 text-[13px] text-[#DC2626] focus:text-[#DC2626]">
          <Eraser className="w-4 h-4 text-[#DC2626]" /> Xóa dữ liệu thu thập
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-[#E2E8F0]" />
        {/* nhóm Dịch vụ ... */}
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</td>
```

**Ví dụ hiển thị:**
<div style="margin-top: 8px; display: flex; gap: 24px; align-items: flex-start; font-size: 13px;">
  <div style="display: inline-flex; gap: 4px; padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 8px; background: white;">
    <span style="width: 32px; height: 32px; display: inline-flex; align-items: center; justify-content: center; border-radius: 8px; color: #155DFC;">👁</span>
    <span style="width: 32px; height: 32px; display: inline-flex; align-items: center; justify-content: center; border-radius: 8px; color: #0D9488;">☰</span>
    <span style="width: 32px; height: 32px; display: inline-flex; align-items: center; justify-content: center; border-radius: 8px; color: #475569; background: #f8fafc;">⋮</span>
  </div>
  <div style="width: 224px; border: 1px solid #e2e8f0; border-radius: 8px; background: white; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); padding: 4px 0;">
    <div style="padding: 4px 12px; font-size: 12px; font-weight: 500; color: #64748b;">Dữ liệu</div>
    <div style="height: 32px; display: flex; align-items: center; gap: 8px; padding: 0 12px; color: #020817;">＋ Tích hợp mới</div>
    <div style="height: 32px; display: flex; align-items: center; gap: 8px; padding: 0 12px; color: #020817;">⟳ Cập nhật dữ liệu</div>
    <div style="height: 32px; display: flex; align-items: center; gap: 8px; padding: 0 12px; color: #dc2626;">⌫ Xóa dữ liệu thu thập</div>
    <div style="height: 1px; background: #e2e8f0; margin: 4px 0;"></div>
    <div style="padding: 4px 12px; font-size: 12px; font-weight: 500; color: #64748b;">Dịch vụ</div>
    <div style="height: 32px; display: flex; align-items: center; gap: 8px; padding: 0 12px; color: #020817;">⏻ Ngừng hoạt động</div>
    <div style="height: 32px; display: flex; align-items: center; gap: 8px; padding: 0 12px; color: #dc2626;">🗑 Xóa dịch vụ</div>
  </div>
</div>

> Từ 15/12/2026 icon trong bảng **tô theo 8 nhóm hành động** ở trên (thay chuẩn cũ "thống nhất `#475569`"). Mục trong menu `⋯` giữ icon `#475569`, mục nguy hiểm đỏ `#DC2626`.

#### 5.3.3. Căn lề cột
**Nguyên tắc:** căn lề dữ liệu khai báo **theo kiểu dữ liệu của cột** (không đặt riêng từng cột). **Tiêu đề cột luôn căn giữa** cho mọi bảng *(PM 12/11/2026)* — áp dụng toàn cục trong `src/index.css` (`table th { text-align: center !important; }`), không cần đặt class căn lề trên từng `th`.

**Viền dọc giữa các cột** *(PM 12/11/2026)*: mọi bảng có viền dọc 1px `#E2E8F0` giữa các cột (cột cuối không viền) — áp dụng toàn cục trong `src/index.css`. Bảng không muốn viền dọc: gắn class `no-col-borders` vào `<table>`.

| Kiểu cột | Căn dữ liệu | Ghi chú |
| :--- | :--- | :--- |
| STT | Giữa | Cột hẹp, độ rộng cố định |
| Văn bản (mã, tên, đơn vị, hệ thống nguồn, người, nội dung) | Trái | Cắt `…` + tooltip (mục 5.3.1) |
| Số lượng, số đếm, phần trăm, số tiền | **Phải**, `tabular-nums` | Cùng số chữ số thập phân trong cột; đơn vị ghi ở tiêu đề (VD "Dung lượng (GB)") |
| Ngày, giờ | Trái | Có cả ngày và giờ (`dd/MM/yyyy HH:mm:ss`) → **giờ xuống dòng thứ 2**; chỉ có ngày → 1 dòng |
| Phiên bản (v1.0.2), mã danh mục | Trái | Dữ liệu định danh |
| Badge (trạng thái, loại nguồn, phương thức kết nối) | **Trái** | Badge dài ngắn khác nhau — căn trái để thẳng một mép, dễ quét dọc (05/10/2026) |
| Thao tác (icon, nút) | Giữa | Mục 5.3.2 |
| Checkbox chọn dòng | Giữa | — |

**Quy tắc kèm theo:**
- Mỗi ô hiển thị **một dòng** (hàng cao 48px); văn bản dài cắt `…` và hiện đầy đủ trong tooltip, không tràn sang cột bên cạnh. **Ngoại lệ:** ô ngày giờ có cả ngày và giờ hiển thị 2 dòng (vẫn trong 48px).
- Giá trị trống `-` căn theo kiểu cột.
- Cột số, ngày, badge, thao tác, STT: rộng vừa nội dung, không xuống dòng (`whitespace-nowrap`); cột văn bản nhận phần rộng còn lại, có `max-width`.
- Tiêu đề gộp nhiều cột được căn giữa; dòng tổng cộng căn theo cột tương ứng.

```tsx
const ALIGN = { stt: 'text-center', text: 'text-left', number: 'text-right tabular-nums', date: 'text-left',
  id: 'text-left', badge: 'text-left', action: 'text-center', select: 'text-center' };
<th className={`... ${ALIGN[col.type]}`}>…</th>
<td className={`... ${ALIGN[col.type]}`}>…</td>
```

### 5.4. Hộp thoại (Dialog / Modal)
- Backdrop mặc định: Làm mờ nền 50% (`bg-black/50`).
- Tiêu đề: Luôn nằm ở phía trên bên trái.
- Nút đóng: Icon `X` ở góc trên bên phải — kiểu **IX**: icon `#64748B`, hover nền `#F1F5F9`, khung 32×32 (`BTN_ICON_CLOSE`).
- **Chiều cao cố định cho modal Xem chi tiết và modal nhiều bước/nhiều tab** *(07/10/2026)*: khung modal có **chiều cao cố định** — không co giãn theo nội dung khi đổi tab/bước — và **thân modal tự cuộn** bên trong; header (tiêu đề, nút X, thanh tab) và footer (nút hành động) **luôn cố định**, không trôi theo nội dung.
  - Chiều cao: `h-[90vh]` (tối đa `max-h-[800px]` với modal rộng ≤ 1024px); modal nhỏ chỉ có vài trường (xác nhận, nhập lý do) **không áp dụng** — giữ chiều cao theo nội dung.
  - Cấu trúc: khung `flex flex-col overflow-hidden` → header `shrink-0` → thân `flex-1 min-h-0 overflow-y-auto custom-scrollbar px-6 py-4` → footer `shrink-0` nền `#F8FAFC`, viền trên `#E2E8F0`.
  - Bảng/khối code dài bên trong thân modal **không tạo thanh cuộn lồng** (trừ khối code mẫu JSON/XML có `max-h` riêng); để thân modal cuộn chung.

```tsx
<div className="bg-white rounded-2xl w-[1024px] max-w-full h-[90vh] max-h-[800px] flex flex-col overflow-hidden">
  <div className="shrink-0 px-6 py-4 border-b border-[#E2E8F0]">{/* tiêu đề + X (+ tab) */}</div>
  <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-6 py-4">{/* nội dung cuộn */}</div>
  <div className="shrink-0 px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex justify-end gap-3">{/* nút */}</div>
</div>
```
- **Khi có Modal chồng nhau (Nested Modals):** Modal mở sau bắt buộc phải sinh ra một lớp Backdrop mới đè lên Modal trước đó, giữ nguyên độ mờ 50% để tạo chiều sâu và tập trung vào Modal hiện tại. Tuyệt đối không để vô tình đóng Modal 1 khi click ra ngoài Modal 2.

**Ví dụ hiển thị:**
<div style="margin-top: 8px; position: relative; height: 250px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; display: flex; align-items: center; justify-content: center;">
  <div style="position: absolute; inset: 0; background: rgba(0,0,0,0.2);"></div>
  <div style="position: absolute; top: 20px; left: 50%; transform: translateX(-50%); background: white; width: 300px; height: 150px; border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); opacity: 0.8; padding: 16px;">
    <h3 style="margin: 0 0 8px 0; font-size: 14px;">Modal 1 (Bị mờ đi)</h3>
  </div>
  <div style="position: absolute; inset: 0; background: rgba(0,0,0,0.3);"></div>
  <div style="position: absolute; top: 60px; left: 50%; transform: translateX(-50%); background: white; width: 250px; padding: 16px; border-radius: 8px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.2); z-index: 10;">
    <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #020817;">Modal 2 (Active)</h3>
    <p style="margin: 0; font-size: 12px; color: #475569;">Đang được tập trung vào với nền backdrop riêng.</p>
  </div>
</div>

### 5.4.1. Popup xác nhận / cảnh báo (ConfirmModal)
Dùng component chung **`ConfirmModal`** (`src/components/common/ConfirmModal.tsx`) cho mọi thao tác cần người dùng xác nhận trước khi thực hiện. **Không dùng** `window.confirm()` / `alert()` của trình duyệt; **không tự viết** modal xác nhận riêng ở từng màn.

**Khi nào dùng:**

| Loại (`type`) | Dùng khi | Ví dụ |
| :--- | :--- | :--- |
| `delete` | Xóa, thao tác **không hoàn tác** | Xóa người dùng, xóa danh mục |
| `warning` | Thao tác **có rủi ro / ảnh hưởng** dữ liệu hoặc người dùng khác (vẫn có thể khôi phục) | Khóa tài khoản, ngừng hoạt động dịch vụ, hủy công bố, thoát khi chưa lưu |
| `info` | Xác nhận thao tác thông thường, cần người dùng chắc chắn | Gửi phê duyệt, đồng bộ dữ liệu, gửi thông báo |
| `success` | Xác nhận một bước đã hoàn tất và hỏi bước tiếp theo | "Đã lưu bản nháp. Gửi phê duyệt ngay?" |

> Kết quả thao tác (thành công / thất bại) **không** dùng popup — dùng Toast (mục 5.5). Popup chỉ dùng khi **cần người dùng quyết định**.

**Bố cục** (modal nhỏ — cao theo nội dung, không áp dụng chiều cao cố định của mục 5.4):

| Phần | Quy định |
| :--- | :--- |
| Nền mờ | `bg-black/50`; bấm ra ngoài = **Hủy**; modal chồng nhau có nền riêng, luôn nằm trên modal đang mở (z-index từ `9100`) |
| Khung | Nền trắng, bo **16px**, rộng tối đa **448px** (`max-w-md`), bóng `shadow-2xl`, `role="alertdialog"` |
| Header | Padding 16×24, viền dưới `#E2E8F0`: **[Icon tròn 40px] Tiêu đề + câu phụ … [X]** |
| Icon | Vòng tròn **40px**, icon lucide **20px**, màu theo loại (bảng dưới) |
| Tiêu đề | **16px / 600 / `#020817`** — dạng "Xác nhận + hành động" (VD: "Xác nhận xóa", "Xác nhận khóa tài khoản") |
| Câu phụ | **13px / 400 / `#64748B`**, dưới tiêu đề — hậu quả của thao tác (VD: "Hành động này không thể hoàn tác."); bỏ trống nếu không cần |
| Thân | Padding 16×24; nội dung hiển thị **thẳng trên nền trắng** (không khung, không nền xám), **13px / `#020817`** — câu hỏi có **tên đối tượng in đậm** (VD: Bạn có chắc chắn muốn xóa người dùng **"Nguyễn Văn A"**?) |
| Footer | Padding 16×24, nền `#F8FAFC`, viền trên `#E2E8F0`, nút **căn phải**, cách nhau 12px: **[Hủy] → [Nút xác nhận]**. Nút "Hủy" / "Hủy bỏ" xám đặc `#6C757D` (GR); nút "Đóng" viền xám (N) — `cancelBtnClass(nhãn)` |
| Nút xác nhận | Nhãn = **động từ của thao tác** (Xóa, Khóa, Gửi, Đồng ý…), không dùng chung chung "OK"; bấm xong popup tự đóng. **Màu theo nhãn** (mục 5.1.1), không theo loại popup — `confirmBtnClass(nhãn)` |

**Icon và màu theo loại:**

| Loại | Icon | Nền vòng tròn | Màu icon | Nút xác nhận |
| :--- | :--- | :--- | :--- | :--- |
| `delete` | `Trash2` | `#FEF2F2` | `#DC2626` | Theo nhãn — mặc định **Đỏ** (E) |
| `warning` | `AlertTriangle` | `#FFF7ED` | `#D97706` | Theo nhãn — mặc định **Primary** (P) |
| `info` | `Info` | `#EAF3FF` | `#155DFC` | Theo nhãn — mặc định **Primary** (P) |
| `success` | `CheckCircle2` | `#F0FDF4` | `#16A34A` | Theo nhãn — mặc định **Primary** (P) |

**Màu nút xác nhận theo nhãn** (`confirmBtnClass`): bắt đầu bằng *Phê duyệt / Hoạt động / Kích hoạt / Mở khóa* → **xanh lá `#10B981`**; chứa *Xóa / Từ chối / Khóa / Ngừng / Dừng / Hủy công khai / Hủy phê duyệt / Hủy tiến trình / Thu hồi* → **đỏ `#DC2626`**; còn lại (Xác nhận, Đồng ý, Tiếp tục, Lưu, Gửi…) → **xanh `#155DFC`**. Popup `warning` có nhãn trung tính ("Đồng ý", "Tiếp tục") nay là **xanh**, không còn đỏ.

```tsx
import { ConfirmModal } from '../../common/ConfirmModal';

<ConfirmModal
  isOpen={showDeleteConfirm}
  onClose={() => setShowDeleteConfirm(false)}
  onConfirm={confirmDelete}
  type="delete"                                   // 'delete' | 'warning' | 'info' | 'success'
  title="Xác nhận xóa"
  subtitle="Hành động này không thể hoàn tác."
  message={<>Bạn có chắc chắn muốn xóa người dùng <b>"{user.name}"</b>?</>}
  confirmText="Xóa"
/>
```


**Ví dụ hiển thị:**
<div style="margin-top: 8px; width: 448px; max-width: 100%; background: white; border-radius: 16px; box-shadow: 0 10px 25px rgba(0,0,0,0.15); overflow: hidden; border: 1px solid #e2e8f0;">
  <div style="display: flex; align-items: flex-start; gap: 12px; padding: 16px 24px; border-bottom: 1px solid #e2e8f0;">
    <div style="width: 40px; height: 40px; border-radius: 50%; background: #FEF2F2; color: #DC2626; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0;">🗑</div>
    <div style="flex: 1;">
      <p style="margin: 2px 0 0; font-size: 16px; font-weight: 600; color: #020817;">Xác nhận xóa</p>
      <p style="margin: 2px 0 0; font-size: 13px; color: #64748B;">Hành động này không thể hoàn tác.</p>
    </div>
    <span style="color: #64748B; font-size: 18px;">✕</span>
  </div>
  <div style="padding: 16px 24px; font-size: 13px; color: #020817;">Bạn có chắc chắn muốn xóa người dùng <b>"Nguyễn Văn A"</b>?</div>
  <div style="display: flex; justify-content: flex-end; gap: 12px; padding: 16px 24px; background: #F8FAFC; border-top: 1px solid #E2E8F0;">
    <span style="height: 40px; padding: 0 16px; display: inline-flex; align-items: center; border-radius: 8px; background: #6C757D; font-size: 13px; font-weight: 500; color: white;">Hủy</span>
    <span style="height: 40px; padding: 0 16px; display: inline-flex; align-items: center; border-radius: 8px; background: #DC2626; font-size: 13px; font-weight: 500; color: white;">Xóa</span>
  </div>
</div>

### 5.5. Thông báo (Toast / Sonner) 
Dùng `toast.success / error / warning / info` của **sonner** (`<Toaster />` đặt 1 lần ở `App.tsx`, cấu hình tại `src/components/ui/sonner.tsx`). **Không dùng** `alert()` / `confirm()` của trình duyệt (xác nhận thao tác dùng popup xác nhận — mục 5.4.1).

| Thuộc tính | Quy định |
| :--- | :--- |
| Vị trí | **Góc trên bên phải** (`top-right`), cách mép trên / phải **12px**; nhiều toast xếp chồng từ trên xuống, toast mới nằm trên |
| Khung | **Nền đặc theo trạng thái**, không viền, bo góc **8px**, bóng `0 4px 12px rgba(0,0,0,0.15)`, padding **12×16px**, cao tối thiểu **44px**, rộng vừa nội dung (tối đa 420px) |
| Bố cục | `[Icon trạng thái]  Nội dung  [X]` — icon bên trái, nút đóng `X` bên phải; khoảng cách giữa các phần **12px** |
| Icon trạng thái | Icon viền (lucide), **20px**, màu trắng: Thành công `CircleCheck`, Lỗi `CircleX`, Cảnh báo `TriangleAlert`, Thông tin `Info` |
| Nội dung | **14px / 500**, chữ **trắng**, 1 câu ngắn, viết hoa chữ đầu, không dấu "!" ở cuối, không emoji (VD: "Thực hiện thao tác thành công") |
| Nút đóng `X` | 16px, màu trắng, luôn hiển thị; hover nền `rgba(255,255,255,0.15)` bo 4px |
| Thời gian hiển thị | Tự ẩn sau **4 giây** (Lỗi: **6 giây**); rê chuột vào thì dừng đếm |

**Màu nền theo trạng thái** (chữ, icon, nút X đều trắng):

| Trạng thái | Hàm gọi | Nền | Dùng khi |
| :--- | :--- | :--- | :--- |
| Thành công | `toast.success` | `#16A34A` *(theo ảnh mẫu)* | Lưu / thêm / sửa / xóa / gửi thành công |
| Lỗi | `toast.error` | `#DC2626` *(đề xuất)* | Thao tác thất bại, lỗi hệ thống |
| Cảnh báo | `toast.warning` | `#D97706` *(đề xuất)* | Dữ liệu chưa hợp lệ ở mức thao tác, cần lưu ý |
| Thông tin | `toast.info` | `#155DFC` *(đề xuất)* | Thông tin trung tính (đang xử lý, đã sao chép…) |

> Lỗi **nhập liệu theo từng trường** không dùng toast — báo lỗi inline ngay dưới ô (viền đỏ mảnh + chữ đỏ 12px).

```tsx
// src/components/ui/sonner.tsx — cấu hình chung, mọi toast trong hệ thống ăn theo
<Sonner
  position="top-right"
  offset={12}
  closeButton
  duration={4000}
  icons={{ success: <CircleCheck className="w-5 h-5" />, error: <CircleX className="w-5 h-5" />,
           warning: <TriangleAlert className="w-5 h-5" />, info: <Info className="w-5 h-5" /> }}
  toastOptions={{ classNames: {
    toast: 'flex items-center gap-3 min-h-11 px-4 py-3 rounded-lg border-0 shadow-[0_4px_12px_rgba(0,0,0,0.15)] text-white text-[14px] font-medium',
    success: '!bg-[#16A34A]', error: '!bg-[#DC2626]', warning: '!bg-[#D97706]', info: '!bg-[#155DFC]',
    closeButton: '!static !order-last !translate-none !bg-transparent !border-0 !text-white hover:!bg-white/15 rounded',
  } }}
/>

toast.success('Thực hiện thao tác thành công');
toast.error('Thực hiện thao tác thất bại', { duration: 6000 });
```

**Ví dụ hiển thị:**
<div style="margin-top: 8px; display: flex; flex-direction: column; gap: 8px; width: fit-content;">
  <div style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; min-height: 44px; background: #16A34A; color: white; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); font-size: 14px; font-weight: 500;">
    <span style="display:inline-flex; width:20px; height:20px; border:2px solid white; border-radius:50%; align-items:center; justify-content:center; font-size:11px;">✓</span>
    <span>Thực hiện thao tác thành công</span>
    <span style="margin-left: 12px; font-size: 16px;">✕</span>
  </div>
  <div style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; min-height: 44px; background: #DC2626; color: white; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); font-size: 14px; font-weight: 500;">
    <span style="display:inline-flex; width:20px; height:20px; border:2px solid white; border-radius:50%; align-items:center; justify-content:center; font-size:11px;">✕</span>
    <span>Thực hiện thao tác thất bại</span>
    <span style="margin-left: 12px; font-size: 16px;">✕</span>
  </div>
</div>

### 5.6. Thẻ thông báo (Card)
- Dùng để gom nhóm thông tin, form hoặc hiển thị các chỉ số thống kê (Dashboard).
- Giao diện mặc định: Nền trắng, bo góc **16px** (`rounded-2xl`), viền 1px `#E2E8F0`, padding 16px.

**Ví dụ hiển thị:**
<div style="margin-top: 8px; padding: 16px; background: white; border: 1px solid #e2e8f0; border-radius: 16px; max-width: 300px;">
  <h3 style="margin: 0 0 4px 0; font-size: 16px; font-weight: 400; color: #64748b;">Tổng số Dữ liệu</h3>
  <p style="margin: 0; font-size: 16px; font-weight: 600; color: #0f172a;">1,245</p>
  <p style="margin: 4px 0 0 0; font-size: 12px; color: #16a34a;">+12% so với tháng trước</p>
</div>

#### 5.6.1. Thẻ thống kê (Stat Card)
- Dùng cho hàng thẻ tóm tắt số liệu ở đầu trang/modal (VD: Tổng số dịch vụ đã thiết lập, Đang hoạt động, Bản nháp, Ngưng hoạt động).

| Thuộc tính | Giá trị |
| :--- | :--- |
| Kích thước tham khảo | 224 × 106px (đo ở cửa sổ 847px — co giãn theo lưới) |
| Nền / viền | `#FFFFFF` / 1px `#E2E8F0` |
| Bo góc / padding | **16px** (`rounded-2xl`) / 16px (`p-4`) |
| Nhãn | **16px**, Regular (400), `#64748B` |
| Số liệu | **16px**, Semibold (600), `#0F172A` |
| Dòng xu hướng (nếu có) | 12px, màu Success/Destructive |
| Ô icon (nếu có) | Bên trái, `p-2 rounded-lg`, nền `{màu}-50`, icon `w-5 h-5` `{màu}-600`. Tổng → blue · Hoạt động → green · Nháp → yellow · Ngưng → slate · Lỗi → red |
| Bố cục hàng thẻ | `grid grid-cols-4 gap-4` |

**Class Tailwind chuẩn:**
```tsx
<div className="bg-white rounded-2xl border border-[#E2E8F0] p-4">
  <div className="flex items-center gap-3">
    <div className="p-2 rounded-lg bg-blue-50">
      <FileText className="w-5 h-5 text-blue-600" />
    </div>
    <div>
      <div className="text-[16px] text-[#64748B]">Tổng số dịch vụ đã thiết lập</div>
      <div className="text-[16px] font-semibold text-[#0F172A]">36</div>
    </div>
  </div>
</div>
```

**Ngoại lệ – Thẻ header màn Tổng quan (Dashboard)** *(06/10/2026)*: ở các màn **Tổng quan** (có biểu đồ bên dưới), hàng thẻ header **giữ kích thước lớn** để cân bằng với các biểu đồ. Màu, viền và bo góc vẫn theo chuẩn.

| Thuộc tính | Giá trị (màn Tổng quan) |
| :--- | :--- |
| Padding / bo góc | **24px** (`p-6`) / 16px (`rounded-2xl`), viền 1px `#E2E8F0`, không bóng |
| Ô icon | Trên trái, **48×48** (`w-12 h-12 rounded-lg`), nền `{màu}-50`, icon **24px** `{màu}-600` |
| Dòng xu hướng (nếu có) | Trên phải, dạng viên: 13px / 500, `#16A34A` trên `#F0FDF4` (giảm: `#DC2626` trên `#FEF2F2`) |
| Số liệu | **30px / Bold (700) / `#0F172A`**, cao dòng 36px |
| Nhãn | Dưới số, **14px / Medium (500) / `#64748B`** |
| Bố cục hàng thẻ | `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6` |

```tsx
<div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] flex flex-col">
  <div className="flex items-center justify-between mb-4">
    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center"><FolderTree className="w-6 h-6" /></div>
    <span className="flex items-center gap-1 text-[13px] font-medium text-[#16A34A] bg-[#F0FDF4] px-2 py-1 rounded-full"><TrendingUp className="w-4 h-4" /> +12%</span>
  </div>
  <h3 className="text-[30px] leading-9 font-bold text-[#0F172A]">124</h3>
  <p className="text-[14px] font-medium text-[#64748B] mt-1">Tổng số danh mục</p>
</div>
```

### 5.7. Chọn giá trị (Select / Dropdown)
- Dùng cho các bộ lọc tìm kiếm hoặc form nhập liệu có danh sách cố định.
- Hiển thị icon chevron ở góc phải để nhận diện dễ dàng.
- **Dòng gợi ý (placeholder) của ô chọn** *(09/10/2026)*: thống nhất dạng **`-- Chọn <tên trường> --`** (VD `-- Chọn đơn vị --`, `-- Chọn trạm kết nối --`, `-- Chọn trường dữ liệu --`); tên trường sau "Chọn" **viết thường** (giữ nguyên từ viết tắt như API, CSDL, IP); là lựa chọn đầu tiên với **`value="" disabled hidden`** — chỉ hiển thị trong ô khi chưa chọn, **không xuất hiện trong danh sách** khi mở ra (09/10/2026); ô `<select>` không gắn `value` phải có `defaultValue=""` để dòng gợi ý hiện ban đầu. Dòng gợi ý tự nhận màu placeholder chung `#94A3B8` (mục 5.2, biến `--color-placeholder`). Không dùng kiểu khác (`Chọn …` không gạch, `- … -`, `— … —`, chỉ `--`/`—`, emoji, `…`). Ô chọn tự dựng (Combobox, Radix Select) dùng cùng chữ và cùng màu `text-[var(--color-placeholder)]`.
- **Không phải placeholder:** lựa chọn mang giá trị thật ở bộ lọc (`Tất cả …`), `-- Không chọn --`, `Chưa phân công`, `Không xác thực` — hiển thị chữ đen như giá trị thường.

**Ví dụ hiển thị:**
<div style="margin-top: 8px;">
  <div style="display: flex; justify-content: space-between; align-items: center; width: 100%; max-width: 250px; padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 13px; background: white; color: #020817; cursor: pointer;">
    <span>Chọn phòng ban...</span>
    <span style="color: #64748b; font-size: 10px;">▼</span>
  </div>
</div>

### 5.8. Nhãn trạng thái (Badge)
- **Mọi badge dùng chung một khung:** chữ **13px / Regular (400)**, padding **2×8**, **viền 1px**, bo góc **16px**, cao **26px**. Chỉ đổi bộ ba màu chữ / nền / viền.

| Cột | Badge | Màu chữ | Màu nền | Màu viền |
| :--- | :--- | :--- | :--- | :--- |
| Loại nguồn | Trong ngành | `#8200DB` | `#FAF5FF` | `#E7E1EC` |
| Loại nguồn | Ngoài ngành | `#2563EB` ¹ | `#EFF6FF` | `#BFDBFE` |
| Phương thức kết nối | Cơ Sở Dữ Liệu | `#4338CA` | `#EEF2FF` | `#E0E7FF` |
| Phương thức kết nối | File | `#475569` | `#F8FAFC` | `#E2E8F0` |
| Phương thức kết nối | API | `#047857` | `#ECFDF5` | `#D1FAE5` |
| Phương thức kết nối | API nhận (JSON) / API nhận (XML) | `#C2410C` | `#FFF7ED` | `#FED7AA` |
| Trạng thái dịch vụ | Hoạt động | `#15803D` | `#F0FDF4` | `#DCFCE7` |
| Trạng thái dịch vụ | Bản nháp / Ngưng hoạt động | `#64748B` | `#F8FAFC` | `#E2E8F0` |
| Trạng thái dữ liệu | Rỗng | `#64748B` | `#F8FAFC` | `#E2E8F0` |
| Trạng thái dữ liệu | Lỗi cập nhật | `#B91C1C` | `#FEF2F2` | `#FEE2E2` |
| Trạng thái dữ liệu | Cập nhật thành công | `#047857` | `#ECFDF5` | `#D1FAE5` |
| Trạng thái dữ liệu | Đang xử lý | `#D97706` ² | `#FFFFFF` | `#F6B657` ² |

**Class Tailwind chuẩn:**
```tsx
<span className="inline-flex items-center h-[26px] px-2 py-0.5 rounded-2xl border text-[13px] font-normal
  text-[#15803D] bg-[#F0FDF4] border-[#DCFCE7]">Hoạt động</span>
```

**Ví dụ hiển thị:**
<div style="display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap;">
  <span style="background: #faf5ff; color: #8200db; border: 1px solid #e7e1ec; padding: 2px 8px; border-radius: 16px; font-size: 13px;">Trong ngành</span>
  <span style="background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; padding: 2px 8px; border-radius: 16px; font-size: 13px;">Ngoài ngành</span>
  <span style="background: #f0fdf4; color: #15803d; border: 1px solid #dcfce7; padding: 2px 8px; border-radius: 16px; font-size: 13px;">Hoạt động</span>
  <span style="background: #ecfdf5; color: #047857; border: 1px solid #d1fae5; padding: 2px 8px; border-radius: 16px; font-size: 13px;">Cập nhật thành công</span>
  <span style="background: #f8fafc; color: #64748b; border: 1px solid #e2e8f0; padding: 2px 8px; border-radius: 16px; font-size: 13px;">Rỗng</span>
</div>

### 5.9. Thẻ chuyển hướng (Tabs)
- Dùng để tổ chức và chuyển đổi nội dung trên cùng một màn hình (VD: Thiết lập dịch vụ / Quản lý nhật ký).
- Nằm **trong vùng nội dung**, dưới breadcrumb.

| Loại | Kích thước | Chữ | Nền | Gạch dưới | Bo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Tab đang chọn** | cao **48px**, padding **12×16** | **14px / 600 / `#155DFC`** | trong suốt | 2px `#155DFC` — *chưa xác nhận ở trang chuẩn* | 0 |
| **Tab thường** | cao 48px, padding 12×16 | 14px / 600 / `#64748B` | trong suốt | không | 0 |

**Class Tailwind chuẩn:**
```tsx
<button className={`h-12 px-4 py-3 text-[14px] font-semibold border-b-2 transition-colors ${
  active ? 'text-blue-600 border-blue-600' : 'text-[#64748B] border-transparent hover:text-[#020817]'}`}>
  Thiết lập dịch vụ
</button>
```

**Ví dụ hiển thị:**
<div style="margin-top: 8px; display: flex; border-bottom: 1px solid #e2e8f0;">
  <div style="height: 48px; box-sizing: border-box; padding: 12px 16px; font-size: 14px; font-weight: 600; color: #155dfc; border-bottom: 2px solid #155dfc; cursor: pointer;">Thiết lập dịch vụ</div>
  <div style="height: 48px; box-sizing: border-box; padding: 12px 16px; font-size: 14px; font-weight: 600; color: #64748b; cursor: pointer;">Quản lý nhật ký</div>
</div>

### 5.10. Lọc theo khoảng thời gian (Date Range Picker)
- Dùng để chọn **Ngày bắt đầu** và **Ngày kết thúc** trong cùng một ô nhập liệu duy nhất.
- Định dạng hiển thị: `DD/MM/YYYY - DD/MM/YYYY`.
- Có icon lịch (`Calendar`) để kích hoạt bảng chọn ngày đôi.

**Ví dụ hiển thị:**
<div style="margin-top: 8px; display: flex; gap: 8px; align-items: center;">
  <div style="position: relative; width: 100%; max-width: 280px;">
    <input type="text" value="01/05/2024 - 12/05/2024" style="width: 100%; padding: 8px 36px 8px 12px; border: 1px solid #155dfc; border-radius: 8px; font-size: 13px; outline: none; background: white;" />
    <span style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); color: #64748b;">📅</span>
  </div>
</div>

### 5.11. Tìm kiếm thông minh (Combobox)
- Dùng cho các danh sách lớn, cho phép người dùng vừa nhập vừa tìm kiếm.
- Quy định: Chỉ hiển thị tối đa **5 kết quả khớp nhất** để đảm bảo gọn gàng.

**Ví dụ hiển thị:**
<div style="margin-top: 8px; width: 100%; max-width: 250px;">
  <input type="text" value="Hà N" style="width: 100%; padding: 8px 12px; border: 1px solid #155dfc; border-radius: 8px 8px 0 0; font-size: 13px; outline: none;" />
  <div style="border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 8px 8px; background: white; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
    <div style="padding: 8px 12px; font-size: 13px; background: #eff6ff; color: #155dfc; cursor: pointer;">Hà <b>N</b>ội</div>
    <div style="padding: 8px 12px; font-size: 13px; color: #020817; cursor: pointer;">Hà <b>N</b>am</div>
    <div style="padding: 8px 12px; font-size: 13px; color: #020817; cursor: pointer;">Hà <b>N</b>ĩnh</div>
    <div style="padding: 8px 12px; border-top: 1px solid #f1f5f9; font-size: 12px; color: #94a3b8; text-align: center;">Hiển thị 3 / 3 kết quả</div>
  </div>
</div>

---

### 5.12. Checkbox, Radio Button & Toggle / Switch
- **Checkbox & Radio Button:** Dùng để chọn một hoặc nhiều. Có màu khi `checked` (thường là màu `primary`) và xám mờ khi `disabled`.
- **Toggle / Switch:** Dùng cho thao tác Bật/Tắt trạng thái hoặc cấp quyền. Thay thế cho Checkbox ở các cấu hình mang tính tức thời.

**Ví dụ hiển thị:**
<div style="margin-top: 8px; display: flex; gap: 24px; align-items: center;">
  <div style="display: flex; align-items: center; gap: 8px;">
    <div style="width: 16px; height: 16px; border-radius: 4px; background: #155dfc; display: flex; align-items: center; justify-content: center; color: white; font-size: 12px;">✓</div>
    <span style="font-size: 13px;">Đã chọn</span>
  </div>
  <div style="display: flex; align-items: center; gap: 8px;">
    <div style="width: 16px; height: 16px; border-radius: 50%; border: 4px solid #155dfc; background: white;"></div>
    <span style="font-size: 13px;">Radio chọn</span>
  </div>
  <div style="display: flex; align-items: center; gap: 8px;">
    <div style="width: 36px; height: 20px; border-radius: 20px; background: #155dfc; position: relative;">
      <div style="width: 16px; height: 16px; border-radius: 50%; background: white; position: absolute; right: 2px; top: 2px;"></div>
    </div>
    <span style="font-size: 13px;">Bật (Toggle)</span>
  </div>
</div>

### 5.13. Tải lên tệp (File Upload / Dropzone)
- Khu vực kéo thả tài liệu (VD: Import Excel/PDF).
- Giao diện có nét đứt (`border-dashed`), hiển thị icon tải lên ở giữa. Khi có tệp sẽ hiển thị tên tệp và icon Xóa.

**Ví dụ hiển thị:**
<div style="margin-top: 8px; border: 2px dashed #cbd5e1; border-radius: 8px; padding: 24px; text-align: center; background: #f8fafc; max-width: 400px;">
  <div style="font-size: 24px; color: #64748b; margin-bottom: 8px;">☁️</div>
  <p style="margin: 0; font-size: 13px; font-weight: 500; color: #020817;">Kéo thả file vào đây hoặc <span style="color: #155dfc; cursor: pointer;">Tải lên</span></p>
  <p style="margin: 4px 0 0 0; font-size: 12px; color: #64748b;">Hỗ trợ: .xlsx, .pdf (Tối đa 10MB)</p>
</div>

### 5.14. Phân trang (Pagination)
Quy định chung — (MUI `Pagination`: variant outlined, size medium, shape rounded). Component dùng chung: `Pagination` trong `pages/collection/collectionUi.tsx`.

| Thành phần | Quy chuẩn |
| :--- | :--- |
| Khối bọc | Nằm dưới bảng, viền trên `#E2E8F0`; padding **13px**; chữ **14px / 400 / `#555555`**; trái – phải dàn hai đầu |
| Ô chọn số dòng (bên trái) | 70×36px, nền `#F0F0F0`, không viền, bo 8px, mũi tên ▾; lựa chọn 10 / 20 / 50 / 100; đổi số dòng → về trang 1 |
| Chữ đếm | "Hiển thị **1-10/1622**" — phần số **in đậm**; cách ô chọn ~10px |
| Nút trang | **32×32px** (rộng thêm theo số, VD "163" ≈ 34px), padding 0 6px, margin 0 3px (cách nhau 6px), bo **8px**, chữ **13px / 700** |
| Trang thường | Nền `#F0F0F0`, chữ `#000000`, không viền |
| **Trang hiện tại** | Nền **`#E6F4FF`**, chữ **`#0091FF`**, viền 1px `rgba(37,99,235,0.5)` |
| Mũi tên Trước / Sau | Chỉ icon `‹` `›`, nền trong suốt, màu `#020817`; ở trang đầu / cuối thì **vô hiệu** (mờ, không bấm được) |
| Dấu "…" | Khối 32×19px, bo 16px, màu `#020817` (không phải nút) |
| Rút gọn số trang | Luôn hiện trang đầu và trang cuối; ≤ 7 trang hiện hết; nhiều hơn thì dạng `1 2 3 4 5 … 163`, `1 … 9 10 11 … 163`, `1 … 159 160 161 162 163` |

```tsx
<Pagination
  className="border-t border-[#E2E8F0]"
  currentPage={page} totalItems={total} pageSize={size}
  onPageChange={setPage} onPageSizeChange={setSize}
/>
```

**Ví dụ hiển thị:**
<div style="margin-top: 8px; display: flex; align-items: center; justify-content: space-between; padding: 13px; font-size: 14px; color: #555555; border: 1px solid #e2e8f0; border-radius: 8px; max-width: 720px; background: white;">
  <div style="display: flex; align-items: center; gap: 10px;">
    <div style="width: 70px; height: 36px; background: #f0f0f0; border-radius: 8px; display: flex; align-items: center; justify-content: space-between; padding: 0 10px; box-sizing: border-box; color: #020817;"><span>10</span><span style="font-size: 10px; color: #64748b;">▼</span></div>
    <span>Hiển thị <b>1-10/1622</b></span>
  </div>
  <div style="display: flex; align-items: center;">
    <span style="width: 32px; text-align: center; margin: 0 3px; color: #020817; opacity: .4;">‹</span>
    <span style="min-width: 32px; height: 32px; margin: 0 3px; border-radius: 8px; background: #e6f4ff; border: 1px solid rgba(37,99,235,.5); color: #0091ff; font-size: 13px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box;">1</span>
    <span style="min-width: 32px; height: 32px; margin: 0 3px; border-radius: 8px; background: #f0f0f0; color: #000; font-size: 13px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center;">2</span>
    <span style="min-width: 32px; height: 32px; margin: 0 3px; border-radius: 8px; background: #f0f0f0; color: #000; font-size: 13px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center;">3</span>
    <span style="width: 32px; text-align: center; margin: 0 3px; color: #020817;">…</span>
    <span style="min-width: 34px; height: 32px; margin: 0 3px; border-radius: 8px; background: #f0f0f0; color: #000; font-size: 13px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center;">163</span>
    <span style="width: 32px; text-align: center; margin: 0 3px; color: #020817;">›</span>
  </div>
</div>

### 5.15. Đường dẫn (Breadcrumb)
- Giúp người dùng biết mình đang ở đâu trong hệ thống.
- Cấu trúc: `Quản lý thu thập / Thiết lập thu thập`, phân cách bằng `/`.
- Toàn bộ breadcrumb: **12px / Regular (400) / `#020817`**. Các mục trước click được (hover gạch chân hoặc đổi màu `#155DFC`), mục hiện tại không click được.

**Class Tailwind chuẩn:**
```tsx
<nav className="flex items-center gap-2 text-[12px] text-[#020817]">
  <button className="hover:text-blue-600">Quản lý thu thập</button>
  <span>/</span>
  <span>Thiết lập thu thập</span>
</nav>
```

**Ví dụ hiển thị:**
<div style="margin-top: 8px; font-size: 12px; display: flex; gap: 8px; color: #020817;">
  <span style="cursor: pointer;">Quản lý thu thập</span>
  <span>/</span>
  <span>Thiết lập thu thập</span>
</div>

### 5.16. Trạng thái (Empty / Loading / Tooltip / Validation)
- **Trạng thái Rỗng (Empty State):** Bảng/danh sách không có dữ liệu. Hiển thị Icon to + Chữ mờ + Nút "Thêm mới".
- **Trạng thái Tải (Loading / Skeleton):** Spinner xoay hoặc khung xám nhấp nháy (skeleton) trong lúc chờ API.
- **Tooltip:** Hiển thị thông tin giải thích khi hover vào icon button (VD: Icon Trash hiện chữ "Xóa bản ghi"), hoặc hiển thị toàn bộ chữ bị cắt. Kiểu dáng thống nhất theo mục 5.3.1.
- **Thông báo Lỗi Input (Validation Form):** Dòng chữ báo lỗi màu đỏ nằm ngay dưới ô Input, viền ô Input cũng chuyển sang đỏ.

**Ví dụ hiển thị (Empty State & Validation):**
<div style="display: flex; gap: 24px; margin-top: 8px; flex-wrap: wrap;">
  <div style="border: 1px dashed #cbd5e1; padding: 24px; text-align: center; border-radius: 8px; background: #f8fafc; flex: 1; min-width: 200px;">
    <div style="font-size: 24px; color: #94a3b8; margin-bottom: 8px;">📂</div>
    <p style="margin: 0; font-size: 13px; font-weight: 500;">Không có dữ liệu</p>
    <button style="margin-top: 8px; background: white; border: 1px solid #e2e8f0; padding: 6px 12px; border-radius: 8px; font-size: 12px; color: #020817; cursor: pointer;">+ Thêm mới</button>
  </div>
  <div style="flex: 1; min-width: 200px;">
    <label style="display: block; font-size: 13px; font-weight: 500; margin-bottom: 4px; color: #dc2626;">Mã dữ liệu *</label>
    <input type="text" value="" style="width: 100%; padding: 8px 12px; border: 1px solid #dc2626; border-radius: 8px; font-size: 13px; outline: none; background: #fef2f2;" />
    <span style="display: block; font-size: 12px; color: #dc2626; margin-top: 4px;">Mã dữ liệu không được để trống</span>
  </div>
</div>

### 5.17. Trường thông tin chỉ đọc (Label – Value)
- Dùng cho màn hình **Xem chi tiết** (modal/trang read-only) hiển thị cặp Nhãn – Giá trị.
- **Tên trường:** 13px / **Semibold (600)** / `#020817` (đen) — **cùng một kiểu với nhãn ở form Thêm mới/Chỉnh sửa** (mục 5.2). Viết hoa chữ đầu, **không dùng** `uppercase`.
- **Giá trị:** 13px / Regular (400) / `#020817`. **Không dùng** in nghiêng (`italic`) hay in đậm.
- **Giá trị trống:** Hiển thị dấu `-`.
- Khoảng cách nhãn – giá trị: 4px (`space-y-1`). Bố cục lưới 2 cột: `grid grid-cols-2 gap-x-6 gap-y-4`; trường dài (Mô tả, Ghi chú) chiếm 2 cột (`col-span-2`).
- Giá trị dạng trạng thái dùng Badge (mục 5.8); giá trị dạng liên kết dùng màu `primary`.
- Tên trường và giá trị cùng màu đen, phân biệt bằng độ đậm (600 so với 400). Chế độ chỉ đọc phân biệt với form nhờ **giá trị không có khung ô nhập**.

**Class Tailwind chuẩn:**
```tsx
<div className="grid grid-cols-2 gap-x-6 gap-y-4">
  <div className="space-y-1">
    <div className="text-[13px] font-semibold text-[#020817]">Tên dịch vụ</div>
    <div className="text-[13px] text-[#020817] break-words">{value || '-'}</div>
  </div>
  <div className="space-y-1 col-span-2">
    <div className="text-[13px] font-medium text-[#020817]">Mô tả</div>
    <div className="text-[13px] text-[#020817] whitespace-pre-line">{description || '-'}</div>
  </div>
</div>
```

**Ví dụ hiển thị:**
<div style="margin-top: 8px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px 24px; max-width: 500px; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; background: white;">
  <div><div style="font-size: 13px; font-weight: 500; color: #020817; margin-bottom: 4px;">Tên dịch vụ</div><div style="font-size: 13px; color: #020817;">API Hộ tịch</div></div>
  <div><div style="font-size: 13px; font-weight: 500; color: #020817; margin-bottom: 4px;">Mức độ bảo mật</div><div style="font-size: 13px; color: #020817;">-</div></div>
  <div style="grid-column: span 2;"><div style="font-size: 13px; font-weight: 500; color: #020817; margin-bottom: 4px;">Mô tả</div><div style="font-size: 13px; color: #020817;">Thu thập dữ liệu hộ tịch từ hệ thống nguồn.</div></div>
</div>

### 5.18. Sidebar, Menu và Header
| Thành phần | Quy chuẩn |
| :--- | :--- |
| **Sidebar** | Rộng **250px** (thu gọn 80px), nền `#FFFFFF`, cố định bên trái, đường kẻ phải 1px `#E2E8F0`. Nút thu gọn/mở rộng tròn 24px nằm đè mép phải |
| **Logo** | Tên hệ thống "Kho Dữ liệu dùng chung" 13px/600 `#020817`; dòng "Thuộc quản lý của Bộ Tư pháp" 12px/400 `#64748B`; chữ cách mép trái 54px |
| **Menu cấp 1** | Chữ 12px/400 **`#000000`** (mọi hàng, kể cả hàng cha — 09/10/2026), cao **35px**, bo 10px, cách mép trái 6px |
| **Menu cấp 2** | Chữ 12px/400, cao **30px**, bo 10px, thụt vào 16px so với cấp 1 |
| **Menu đang chọn** | Nền **`#EAF3FF`**, chữ **`#155DFC`**, đậm **500**, bo **10px** |
| **Header** | Cao **64px**, nền trắng, viền dưới 1px `#E2E8F0`; bên phải nút chuông 40×40 tròn, icon `#475569`, kèm số đếm (VD "99+") |

**Class Tailwind chuẩn (menu):**
```tsx
<aside className="w-[250px] bg-white">…</aside>
<button className={`w-full h-[35px] px-2 rounded-[10px] text-[12px] text-left ${
  active ? 'bg-[#EAF3FF] text-blue-600 font-medium' : 'text-[#020817] font-normal hover:bg-[#F8FAFC]'}`}>
  Thiết lập thu thập
</button>
<header className="h-16 bg-white border-b border-[#E2E8F0]">…</header>
```

**Tên menu chuẩn (theo trang Bộ Tư pháp):** Tổng quan; Quản lý thu thập (Dashboard, Thiết lập thu thập, Xem dữ liệu thu thập, Đối soát dữ liệu, Xử lý dữ liệu); Danh mục dùng chung; Quản lý dữ liệu chủ; Dữ liệu mở; Cung cấp dữ liệu; Quản trị & vận hành.

### 5.19. Tìm kiếm và Bộ lọc
Theo số đo trang chuẩn Bộ Tư pháp (cửa sổ 1534px), (05/10/2026).

**Thanh tìm kiếm**
| Thuộc tính | Quy chuẩn |
| :--- | :--- |
| Bố cục | Nhóm trái: ô tìm kiếm (giãn hết) → nút Tìm kiếm → nút Bộ lọc; nhóm phải: Thêm mới → nút viền → Kết xuất; hai nhóm dàn hai đầu (`justify-between`) |
| Khoảng cách | **6px** giữa ô tìm kiếm và nút, giữa các nút trong cả hai nhóm (`gap-1.5`) |
| Ô tìm kiếm | Cao **40px**, bo 8px, viền 1px `#E2E8F0`, nền trắng, đệm ngang **16px**, chữ 13px/400 `#020817`. **Không** đặt icon trong ô, **không** có nút X xóa nhanh |
| Placeholder | "Tìm kiếm theo " + các trường được tìm. VD: *Tìm kiếm theo tên dịch vụ, mã dịch vụ, hệ thống nguồn* |
| Nút Tìm kiếm | 40×40, bo 8px, nền `#10B981`, icon trắng (mục 5.1) |
| Nút Bộ lọc | 40×40, bo 8px, **nền trắng**, viền `#CBD5E1`, icon `#475569`; vùng lọc đang mở: nền `#EAF3FF`, viền `#BFDBFE`, icon `#155DFC` và đổi thành `X` |

**Cách tìm**
- **Chỉ ra kết quả khi bấm nút Tìm kiếm hoặc nhấn Enter** trong ô tìm kiếm — gõ chữ không tự lọc.
- Giá trị trong vùng bộ lọc **cũng chỉ áp dụng khi bấm Tìm kiếm / Enter** (cùng lúc với từ khóa).
- Mỗi lần tìm quay về trang 1. So khớp **không phân biệt hoa/thường và dấu tiếng Việt**.
- Không có kết quả → trạng thái rỗng (mục 5.16).
- Vùng cuộn chứa thanh tìm kiếm phải chừa chỗ cho viền focus 2px (VD `-mx-0.5 px-0.5`), không để ô/nút sát mép bị cắt viền.

**Vùng bộ lọc** (hiện khi bấm nút Bộ lọc, nằm ngay dưới thanh tìm kiếm, **có khung xám bao quanh**)
| Thuộc tính | Quy chuẩn |
| :--- | :--- |
| Khung | Nền `#F8FAFC`, viền 1px `#E2E8F0`, bo 8px, đệm 16px; cách thanh tìm kiếm **15px** |
| Ô lọc | Rộng tối thiểu **193px**, **tự giãn đều lấp đủ chiều ngang khung** (`auto-fit`), tự xuống hàng khi không đủ chỗ; cao **40px**, bo 8px, nền trắng; khoảng cách giữa ô **8px** |
| Nhãn trên ô | **13px / Semibold (600) / `#0E0D0D`**, cao 20px, cách ô **2px** |

```tsx
<div className="flex items-center justify-between gap-4">
  <div className="flex-1 flex items-center gap-1.5">
    <input className="w-full h-10 px-4 border border-[#E2E8F0] rounded-lg text-[13px]" placeholder="Tìm kiếm theo ..."
      onKeyDown={(e) => e.key === 'Enter' && runSearch()} />
    <button onClick={runSearch} className="w-10 h-10 rounded-lg bg-[#10B981] text-white"><Search /></button>
    <button className="w-10 h-10 rounded-lg border bg-white border-[#CBD5E1] text-[#475569] hover:bg-[#F8FAFC]"><Filter /></button>
  </div>
  <div className="flex items-center gap-1.5">{/* Thêm mới, ..., Kết xuất */}</div>
</div>
<div className="mt-[15px] p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg grid grid-cols-[repeat(auto-fit,minmax(193px,1fr))] gap-2">
  <div>
    <label className="block text-[13px] font-semibold text-[#0E0D0D] leading-5 mb-0.5">Trạng thái</label>
    <select className="w-full h-10 px-3 border border-[#E2E8F0] rounded-lg text-[13px]">…</select>
  </div>
</div>
```

---

### 5.20. Tùy chọn cột (ẩn/hiện và sắp xếp thứ tự trường ở danh sách)

Cho phép người dùng chọn các trường muốn xem **và sắp xếp thứ tự cột** trên bảng danh sách (sắp xếp bổ sung ngày 07/10/2026).

| Thuộc tính | Quy chuẩn |
| :--- | :--- |
| Nút | Icon outline 40×40 (`Columns3`), đặt **trước** nút Bộ lọc, tooltip "Tùy chọn cột". Đang mở: nền `#EAF3FF`. Đang ẩn/hiện khác mặc định: chấm xanh `#155DFC` góc phải trên |
| Khung (Popover) | Rộng 288px, căn phải, viền `#E2E8F0`, bo 8px. Đầu khung: "Hiển thị & sắp xếp cột" + bộ đếm `đang hiện/tổng` (12px `#64748B`), dòng hướng dẫn 12px "Kéo ⋮⋮ hoặc dùng ↑ ↓ để đổi thứ tự". Mỗi dòng cao 36px: tay cầm `GripVertical` `#94A3B8` → ô tích xanh `#155DFC` + tên 13px → nút ↑ ↓ 24×24 (hiện khi rê chuột/focus, khóa ở dòng đầu/cuối). Danh sách dài cuộn trong khung (cao tối đa 320px) |
| Thứ tự mặc định | **Theo thứ tự trường khi Nạp cấu trúc** — khai báo `ColumnDef` theo đúng thứ tự này |
| Sắp xếp | Kéo tay cầm ⋮⋮ (khi kéo: dòng đang kéo mờ 50%, vạch xanh `#155DFC` 2px báo vị trí thả) hoặc bấm ↑ ↓. Kéo được cả cột đang ẩn và cột "luôn hiện". STT luôn đầu, Thao tác luôn cuối |
| Danh sách trường | Gồm các cột mặc định **và** các trường khác của bản ghi (kể cả trường trong popup chi tiết) |
| Cột cố định | STT và Thao tác luôn hiện (không có trong danh sách). Cột định danh chính khóa ô tích, ghi "(luôn hiện)" |
| Thao tác | Tích/bỏ tích và đổi thứ tự áp dụng **ngay** (không cần nút Áp dụng), khung vẫn mở. "Chọn tất cả" bật toàn bộ; bấm lần nữa chỉ giữ cột khóa. "Khôi phục mặc định" (chữ `#155DFC`, khóa khi đang ở mặc định) trả về **cả ẩn/hiện lẫn thứ tự** |
| Ghi nhớ | Lưu `{ order, visible }` theo **từng bộ dữ liệu** trên trình duyệt (`localStorage`, khóa `dldc.columns.<màn>.<bộ dữ liệu>`); đọc được dữ liệu lưu dạng cũ (mảng cột đang hiện). Chấm xanh trên nút khi ẩn/hiện **hoặc** thứ tự khác mặc định. Không ảnh hưởng dữ liệu và bộ lọc |
| Nhiều cột | Bảng cuộn ngang, cột Thao tác ghim phải (mục 5.3.2), văn bản dài cắt `…` + tooltip (mục 5.3.1) |

**Code dùng chung** (`collectionUi.tsx`): `ColumnDef<T>` (`key`, `label`, `render`, `locked`, `defaultVisible`, `wide`), hook `useVisibleColumns(storageKey, columns)` (trả `order`, `visible`, `visibleColumns` theo thứ tự, `toggle`, `setAll`, `move`, `reset`, `isDefault`) và component `<ColumnPicker />` (Popover, kéo-thả HTML5 sẵn có — không thêm thư viện). Bảng nhận `columns={cols.visibleColumns}` và tự vẽ cột.

```tsx
const cols = useVisibleColumns(`dldc.columns.civil-registry.${datasetId}`, columnDefs);
<ColumnPicker columns={columnDefs} order={cols.order} visible={cols.visible} onToggle={cols.toggle}
  onToggleAll={cols.setAll} onMove={cols.move} onReset={cols.reset} isDefault={cols.isDefault} />
<Table columns={cols.visibleColumns} ... />
```

---

## 6. Quy định chung về giao diện Trình duyệt & Duyệt

- **Giao diện Trình duyệt:** Các bảng danh sách phải có bộ lọc (Filter) và ô tìm kiếm (Search) ở phía trên.
- **Quy trình Duyệt:**
    - Trạng thái Chờ duyệt: Màu vàng.
    - Đã duyệt: Màu xanh lá.
    - Từ chối: Màu đỏ.
    
    **Ví dụ hiển thị:**
    <div style="display: flex; gap: 8px; margin-top: 8px; margin-bottom: 8px;">
      <span style="background: #dcfce7; color: #16a34a; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 500;">Đã duyệt</span>
      <span style="background: #fef08a; color: #ca8a04; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 500;">Chờ duyệt</span>
      <span style="background: #fee2e2; color: #dc2626; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 500;">Từ chối</span>
    </div>
- **Thanh điều hướng (Sidebar):** Luôn cố định bên trái, chứa menu chức năng chính (mục 5.18).

---

## 7. Token dùng chung và nghiệm thu

### 7.1. Biến CSS (đặt trong `src/index.css`, dùng biến thay cho mã màu rời)
```css
:root {
  --font-sans: 'Inter', system-ui, sans-serif;
  --text: #020817;
  --text-strong: #0F172A;
  --text-muted: #64748B;
  --text-secondary: #475569;
  --text-outline-btn: #334155;
  --primary: #155DFC;          /* màu xanh chính duy nhất: nút chính, menu, tab, link, focus */
  --link-active-bg: #EAF3FF;
  --bg: #FFFFFF;
  --bg-subtle: #F8FAFC;
  --border: #E2E8F0;
  --border-strong: #CBD5E1;
  --table-row-border: #E0E0E0;
  --radius-btn: 8px;
  --radius-card: 16px;
  --radius-menu: 10px;
  --radius-badge: 16px;
  --sidebar-w: 250px;
  --header-h: 64px;
  --row-h: 48px;
  --btn-h: 40px;
}
body { font-family: var(--font-sans); font-size: 13px; color: var(--text); }
button, input, select, textarea { font-family: inherit; }
```


