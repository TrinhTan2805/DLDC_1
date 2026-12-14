# Dữ liệu mẫu kiểm tra: Xóa, Ngừng hoạt động, Thu hồi công bố

> Prototype: http://localhost:3000 · Đăng nhập: bấm **Đăng nhập bằng SSO**.
> Đi kèm tài liệu `phan_tich_rang_buoc_xoa_ngung.md` (log 285).
> Dữ liệu mẫu tự nạp lại khi phiên bản dữ liệu thay đổi. Muốn làm lại từ đầu: F12 → Console → `localStorage.clear()` → tải lại trang → đăng nhập lại.

## 1. Thiết lập điều phối (Cung cấp dữ liệu → Thiết lập điều phối dữ liệu)

| # | Bản ghi | Trạng thái | Thao tác | Kết quả mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| 1.1 | SVC-HOTICH-001 | Đang công khai | ⋮ → Xóa | Bị chặn: *Đã được khai thác* + 2 đơn vị đăng ký; hướng dẫn chỉ được Ngừng hoạt động (không hiện số lượt gọi) |
| 1.2 | SVC-HOTICH-001 | Đang công khai | ⋮ → Ngừng hoạt động, bỏ trống lý do | Báo lỗi bắt nhập lý do |
| 1.3 | SVC-HOTICH-001 | Đang công khai | ⋮ → Ngừng hoạt động, nhập lý do | Chuyển *Ngừng hoạt động* ngay; rê chuột nhãn thấy lý do |
| 1.4 | SVC-HOTICH-001 | Ngừng hoạt động | ⋮ → Kích hoạt lại | Hộp xác nhận, không có ô lý do; về *Đang công khai* |
| 1.5 | SVC-KETHON-002 | Chờ phê duyệt | ⋮ → Xóa | Mục Xóa bị khóa (tooltip *Đang chờ duyệt*) |
| 1.6 | SVC-KHAISINH-003 | Bản nháp | ⋮ → Xóa | Hộp xác nhận xóa → xóa được |
| 1.7 | SVC-QTV-007 | Đã duyệt, chưa ai dùng | ⋮ → Xóa | Hộp xác nhận xóa → xóa được, **không cần ngừng** |
| 1.8 | SVC-LLTP-005 | Ngừng hoạt động | Xem chi tiết | Khung cam *Dịch vụ đã ngừng hoạt động* có lý do, người, thời gian |
| 1.9 | SVC-LLTP-005 | Ngừng hoạt động, đã được khai thác | ⋮ → Xóa | Bị chặn: *Dịch vụ đã được khai thác nên không được xóa, chỉ giữ ở trạng thái Ngừng hoạt động* |
| 1.10 | SVC-OD-LUATSU-006 | Đang công khai, cấp dữ liệu mở | Xem chi tiết | Ô *Chọn tệp dữ liệu mở* hiện *API Danh sách Luật sư Việt Nam* |
| 1.9a | SVC-QTV-007 | Đã duyệt, chưa khai thác | ⋮ → Xóa → Đồng ý | Xóa được; popup ghi *tự động xóa khỏi màn Quản lý API Cung cấp & Đối soát*; API cùng mã biến mất ở màn đó |
| 1.11 | SVC-OD-TGPL-008 | Ngừng hoạt động, nguồn đã thu hồi | Xem chi tiết | Ô *Chọn tệp dữ liệu mở* hiện tên tệp kèm *– Đã thu hồi* |

## 2. Công bố dữ liệu mở (Dữ liệu mở → Công bố dữ liệu mở, tab Yêu cầu công bố)

| # | Bản ghi | Trạng thái | Thao tác | Kết quả mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| 2.1 | Danh sách tổ chức thực hiện TGPL Q1-2026.xlsx | Đã công bố | ⋮ → Xóa | Bị chặn: *Đang công bố*; hướng dẫn Thu hồi công bố |
| 2.2 | (như 2.1) | Đã công bố | ⋮ → Thu hồi công bố, nhập lý do | Chuyển *Đã thu hồi*; Xóa lại → hộp xác nhận xóa |
| 2.3 | API Danh sách Luật sư Việt Nam | Đã công bố, có API SVC-OD-LUATSU-006 | ⋮ → Xóa | Bị chặn 2 lý do: *Đang công bố* + *Dịch vụ API cung cấp cho Cổng*; hướng dẫn ngừng, xóa API rồi thu hồi |
| 2.4 | (như 2.3) | Đã công bố | Thu hồi công bố | Chuyển *Đã thu hồi*; sang Thiết lập điều phối thấy SVC-OD-LUATSU-006 **vẫn Đang công khai** |
| 2.5 | Danh sách người thực hiện TGPL 2025 (bản cũ).xlsx | Đã thu hồi, có API SVC-OD-TGPL-008 (đã ngừng) | ⋮ → Xóa | Bị chặn: chỉ còn *Dịch vụ API cung cấp cho Cổng* |
| 2.6 | (như 2.5) | Đã thu hồi | Xóa SVC-OD-TGPL-008 ở Thiết lập điều phối, quay lại ⋮ → Xóa | Hộp xác nhận xóa → xóa được |
| 2.7 | Danh sách tổ chức thực hiện TGPL Q4-2025.xlsx | Đã thu hồi, không có API | Xem chi tiết; ⋮ → Xóa | Khung cam *Dữ liệu đã thu hồi công bố*; xóa được |
| 2.8 | Yêu cầu phê duyệt Danh sách Luật sư Việt Nam mới.xlsx | Chờ công bố | ⋮ → Xóa | Mục Xóa bị khóa |
| 2.9 | Danh sách Luật sư Việt Nam cũ (Lỗi định dạng).xlsx | Từ chối | ⋮ → Xóa | Hộp xác nhận xóa → xóa được |
| 2.10 | Danh sách Luật sư Việt Nam bổ sung T12-2026.xlsx | Bản nháp | ⋮ → Xóa | Hộp xác nhận xóa → xóa được |

## 2b. Công bố → Phê duyệt → Lịch công bố (khớp site test)

| # | Bản ghi | Trạng thái | Thao tác | Kết quả mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| 2b.1 | Yêu cầu phê duyệt Danh sách Luật sư Việt Nam mới.xlsx | Chờ phê duyệt (không tích *Công bố ngay*) | Tab Phê duyệt → Phê duyệt | Chuyển **Chờ công bố**, thông báo *vui lòng thiết lập Lịch công bố* |
| 2b.2 | Tab Lịch công bố → Thêm lịch mới | – | Mở ô *Tập dữ liệu áp dụng* | Chỉ có yêu cầu Chờ công bố chưa có lịch (id 3 sau 2b.1, id 11). Không có id 10 vì đã có lịch |
| 2b.3 | Như 2b.2, chọn id 11 → Xác nhận | – | Mở lại *Thêm lịch mới* | id 11 không còn trong danh sách chọn (mỗi yêu cầu 1 lịch) |
| 2b.4 | Danh sách tổ chức TGPL Q1-2026.xlsx | Đã công bố, lịch Hoạt động | ⋮ → Thu hồi công bố | Popup báo lịch sẽ Tạm dừng; tab Lịch: lịch Tạm dừng, nút *Tiếp tục* khóa (*Yêu cầu công bố đã thu hồi*) |
| 2b.5 | Danh sách tổ chức TGPL Q4-2025.xlsx | Đã thu hồi, có lịch Tạm dừng | ⋮ → Xóa | Popup cảnh báo lịch cũng bị xóa; xác nhận → tab Lịch mất lịch này |
| 2b.6 | Danh sách Luật sư Việt Nam Q4-2026.xlsx | Chờ công bố, có lịch | ⋮ → Xóa | Popup cảnh báo xóa kèm lịch |
| 2b.7 | Yêu cầu đã thu hồi ở 2b.4 | Đã thu hồi | ⋮ → Gửi duyệt → Phê duyệt | Không tích *Công bố ngay* → Chờ công bố; tab Lịch: nút *Tiếp tục* mở lại, người dùng tự bật |

## 3. Thiết lập danh mục dữ liệu mở (Dữ liệu mở → Thiết lập danh mục dữ liệu mở)

| # | Bản ghi | Trạng thái | Thao tác | Kết quả mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| 3.1 | ODC001 – Danh sách tổ chức thực hiện TGPL | Đã phê duyệt | ⋮ → Xóa | Bị chặn: Metadata (1) + yêu cầu công bố (3) |
| 3.2 | ODC002 – Danh sách người thực hiện TGPL | Đã phê duyệt | ⋮ → Xóa | Bị chặn: Metadata + yêu cầu công bố |
| 3.3 | ODC003 – Danh sách Luật sư Việt Nam | Đã phê duyệt | ⋮ → Xóa | Bị chặn: Metadata (1) + yêu cầu công bố (4) |
| 3.4 | ODC012 – Danh sách Quản tài viên | Đã phê duyệt, chưa dùng | ⋮ → Xóa | Hộp xác nhận xóa → xóa được |
| 3.5 | ODC004 – Danh sách Tổ chức hành nghề Luật sư | Bản nháp | ⋮ → Xóa | Xóa được |
| 3.6 | ODC010 – Danh sách Thừa phát lại | Chờ duyệt | ⋮ → Xóa | Mục Xóa bị khóa |
| 3.7 | ODC011 – Danh sách Trọng tài viên thương mại | Từ chối | ⋮ → Xóa | Xóa được |

| 3.8 | Tab Metadata – `danh_sach_luat_su.xlsx` (ODC003) | Chuyển sang Ngừng hoạt động (Chỉnh sửa) | 🗑 Xóa | Bị chặn: 4 yêu cầu công bố đang dùng |
| 3.9 | Công bố dữ liệu mở → Gửi yêu cầu công bố | – | Mở ô *Danh mục dữ liệu mở* | Chỉ có ODC001–003 (Đã phê duyệt + có Metadata hoạt động). ODC012 không có vì chưa có Metadata |
| 3.10 | Như 3.9, chọn ODC003 | – | Mở ô *Chọn metadata* | Chỉ có `danh_sach_luat_su.xlsx` |
| 3.11 | Tab Metadata → Thêm Metadata cho ODC012 | Hoạt động | Quay lại 3.9 | ODC012 xuất hiện trong danh sách chọn |

> Danh mục ở màn này đã lưu vào trình duyệt (dùng chung với màn Công bố). Muốn về dữ liệu mẫu: chạy `localStorage.clear()` rồi tải lại.

## 4. Danh mục dùng chung (Danh mục dùng chung → Thiết lập danh mục)

| # | Bản ghi | Trạng thái | Thao tác | Kết quả mong đợi |
| :--- | :--- | :--- | :--- | :--- |
| 4.1 | DM-GIOITINH | Hiệu lực | ⋮ → Xóa | Bị chặn: API khai thác (2), quy tắc xử lý (1), quan hệ với DM-QUANHEGD |
| 4.2 | DM-DANTOC | Hiệu lực, chưa dùng | ⋮ → Xóa | Hộp xác nhận xóa → xóa được |
| 4.3 | DM-QUOCGIA / DM-TONGIAO / DM-COQUAN | Chờ phê duyệt | ⋮ → Xóa | Mục Xóa bị khóa |
| 4.4 | DM-HC | Đang soạn thảo | ⋮ → Xóa | Bị chặn: quy tắc xử lý dữ liệu + quan hệ với DM-COQUAN |
| 4.5 | DM-QUANHEGD | Đang soạn thảo | ⋮ → Xóa | Bị chặn: quan hệ với DM-GIOITINH |
| 4.6a | DM-HONNHAN | Hết hiệu lực | ⋮ → Xóa | Bị chặn: API khai thác (SVC-DM-HONNHAN) |
| 4.6 | DM-NGHENGHIEP | Đã phê duyệt, chưa dùng | ⋮ → Xóa | Xóa được |
| 4.7 | DM-TRINHDO | Từ chối | ⋮ → Xóa | Xóa được |
