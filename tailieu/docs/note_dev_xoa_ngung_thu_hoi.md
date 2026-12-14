# Note cho dev: Xóa · Ngừng hoạt động · Thu hồi công bố

> Phạm vi: Thiết lập danh mục dữ liệu mở (Danh mục, Metadata), Công bố dữ liệu mở (Yêu cầu công bố, Lịch công bố), Thiết lập điều phối (Dịch vụ API), Quản lý API Cung cấp & Đối soát.
> Mẫu giao diện: prototype DLDC_1, log 285. Sơ đồ đã gửi BA: `so_do_xoa_ngung_thu_hoi_du_lieu_mo_api.docx`.
> Phân tích đầy đủ: `phan_tich_rang_buoc_xoa_ngung.md`. Dữ liệu mẫu kiểm tra: `du_lieu_mau_kiem_tra_xoa_ngung.md`.

## 1. Quy tắc chung

1. Chỉ xóa bản ghi **chưa được dùng**. Bản ghi đã được dùng thì không cho xóa và hiện popup **Không thể xóa**:
   - liệt kê từng nhóm nơi đang dùng, kèm số lượng và tối đa 5 tên mỗi nhóm;
   - có dòng hướng dẫn cách gỡ.
2. Bản ghi **Chờ phê duyệt**: khóa nút Xóa và hiện tooltip.
3. **Xóa mềm**: ghi `deleted_at`, `deleted_by`. Danh sách lọc `deleted_at IS NULL`. Nhật ký khai thác, đối soát và audit log vẫn join được bản ghi đã xóa.
4. **Backend kiểm tra lại** trước khi xóa, không chỉ dựa vào giao diện. Còn phụ thuộc thì trả **409 Conflict** kèm danh sách nơi đang dùng.
5. Ngừng hoạt động và Thu hồi công bố:
   - có hiệu lực ngay, **không cần phê duyệt**;
   - **bắt buộc nhập lý do**, tối đa 500 ký tự.
6. Kích hoạt lại dịch vụ API: chỉ xác nhận, không cần lý do, không cần phê duyệt.
7. Không gửi thông báo cho đơn vị khai thác khi ngừng hoặc thu hồi.
8. Mọi thao tác Xóa, Ngừng, Kích hoạt lại, Thu hồi đều ghi audit log: thời gian, thao tác, người thực hiện, lý do. Màn hình **không** hiển thị bảng lịch sử.

## 2. Chuỗi dữ liệu mở và thứ tự xóa

```mermaid
flowchart LR
  DM[Danh mục DL mở] --> MD[Metadata] --> YC[Yêu cầu công bố] --> API[Dịch vụ API] --> CONG[Cổng DL mở]
```

- Thứ tự xóa đi ngược chuỗi: **Dịch vụ API → Yêu cầu công bố → Metadata → Danh mục**.
- Dịch vụ API đã được khai thác thì giữ vĩnh viễn. Vì vậy các mắt xích phía trước nó cũng không xóa được.

## 3. Điều kiện xóa từng màn

Thứ tự kiểm tra trong mỗi bảng là từ trên xuống. Điều kiện đầu tiên khớp sẽ quyết định kết quả.

### 3.1. Dịch vụ API (Thiết lập điều phối)

| # | Điều kiện | Kết quả | Text trên UI |
|---|---|---|---|
| 1 | `status = PENDING` | Khóa nút Xóa | Tooltip: *Dịch vụ đang chờ phê duyệt* |
| 2 | Đã được khai thác: có ít nhất 1 lượt gọi trong **toàn bộ lịch sử** (Kiểm soát & giám sát cung cấp → Nhật ký khai thác) | Chặn **vĩnh viễn**, kể cả khi đã Ngừng hoạt động | Nhóm *Đã được khai thác*: "Đã có đơn vị gọi API của dịch vụ này". Hint khi đang chạy: "Dịch vụ đã được khai thác nên không được xóa. Có thể Ngừng hoạt động để dừng cung cấp." Hint khi đã ngừng: "…chỉ giữ ở trạng thái Ngừng hoạt động." |
| 3 | Đang chạy (Đã duyệt / Đang công khai) **và** có đơn vị đăng ký khai thác | Chặn, phải Ngừng hoạt động trước | Nhóm *Đơn vị đăng ký khai thác*. Hint: "Vui lòng Ngừng hoạt động dịch vụ trước khi xóa." |
| 4 | Không khớp điều kiện nào ở trên | Hộp xác nhận → xóa mềm | "Dịch vụ sẽ bị gỡ khỏi danh sách và tự động xóa khỏi màn Quản lý API Cung cấp & Đối soát." |

- Popup chặn **không hiển thị số lượt gọi**. Không thêm cột lượt gọi vào danh sách.
- Xóa dịch vụ → **xóa luôn** API cùng mã ở màn *Quản lý API Cung cấp & Đối soát*, trong cùng transaction.

### 3.2. Yêu cầu công bố (Công bố dữ liệu mở)

| # | Điều kiện | Kết quả | Text trên UI |
|---|---|---|---|
| 1 | `status = PENDING` (Chờ phê duyệt) | Khóa mục Xóa | Tooltip: *Yêu cầu đang chờ duyệt* |
| 2 | `status = PUBLISHED` (Đã công bố) | Chặn, phải Thu hồi công bố trước | Nhóm *Đang công bố (có trong danh sách chọn khi thiết lập API)* |
| 3 | Còn dịch vụ API **chưa xóa**, ở bất kỳ trạng thái nào, lấy yêu cầu này làm nguồn | Chặn | Nhóm *Dịch vụ API cung cấp cho Cổng dữ liệu mở*, liệt kê `mã – tên` |
| 4 | Không khớp điều kiện nào ở trên (Bản nháp, Từ chối, Chờ công bố, Đã thu hồi) | Hộp xác nhận → xóa mềm. **Lịch công bố gắn kèm bị xóa theo** | Nếu có lịch, popup thêm dòng cam: "Lịch công bố của yêu cầu này (…) cũng sẽ bị xóa." |

### 3.3. Metadata (Thiết lập danh mục dữ liệu mở)

| # | Điều kiện | Kết quả | Text trên UI |
|---|---|---|---|
| 1 | `status = ACTIVE` | Khóa nút Xóa | Tooltip: *Không thể xóa bản ghi đang hoạt động* |
| 2 | Có yêu cầu công bố (chưa xóa) đã chọn metadata này | Chặn | Hint: "Vui lòng xóa các yêu cầu công bố dùng metadata này trước khi xóa." |
| 3 | Không khớp điều kiện nào ở trên | Hộp xác nhận → xóa mềm | |

Yêu cầu công bố phải **lưu `metadata_id`** đã chọn. Bản ghi cũ chưa có `metadata_id` thì đối chiếu theo danh mục.

### 3.4. Danh mục dữ liệu mở

| # | Điều kiện | Kết quả | Text trên UI |
|---|---|---|---|
| 1 | `approval_status = PENDING` | Khóa mục Xóa | Tooltip: *Danh mục đang chờ duyệt* |
| 2 | Còn Metadata, hoặc còn yêu cầu công bố (**kể cả đã thu hồi**) thuộc danh mục | Chặn | Nhóm *Metadata*, *Yêu cầu công bố dữ liệu* |
| 3 | Không khớp điều kiện nào ở trên | Hộp xác nhận → xóa mềm | |

- Danh mục **Đã phê duyệt** hoặc **Chờ duyệt** thì không được chỉnh sửa.
- Phê duyệt ở tab Phê duyệt phải cập nhật trạng thái ở tab Quản lý.

## 4. Trạng thái và lịch công bố

### 4.1. Yêu cầu công bố

```mermaid
stateDiagram-v2
  [*] --> DRAFT: Tạo
  DRAFT --> PENDING: Gửi duyệt
  PENDING --> PUBLISHED: Duyệt (tích Công bố ngay)
  PENDING --> SCHEDULED: Duyệt (không tích)
  PENDING --> REJECTED: Từ chối
  SCHEDULED --> PUBLISHED: Lịch chạy
  PUBLISHED --> REVOKED: Thu hồi (lý do, không cần duyệt)
  REVOKED --> PENDING: Sửa / Gửi duyệt lại
```

- Nhãn trạng thái: Bản nháp · Chờ phê duyệt · **Chờ công bố** (SCHEDULED) · Đã công bố · Từ chối · **Đã thu hồi** (REVOKED, mới).
- Chỉ yêu cầu **Đã công bố** mới hiện trong danh sách *Chọn tệp dữ liệu mở* khi thiết lập API.
- Chờ công bố chưa ra Cổng, nên không có nút Thu hồi.

### 4.2. Khi Thu hồi công bố

- Gỡ yêu cầu khỏi danh sách *Chọn tệp dữ liệu mở*. Từ đó không tạo được dịch vụ API mới từ yêu cầu này.
- Dịch vụ API đã thiết lập **không bị ảnh hưởng** và vẫn cấp dữ liệu cho Cổng. Muốn gỡ dữ liệu khỏi Cổng thì Ngừng hoạt động dịch vụ API.
- Màn chi tiết dịch vụ API vẫn hiện tên tệp, kèm nhãn *– Đã thu hồi*.
- Lịch công bố của yêu cầu tự chuyển **Tạm dừng** và giữ nguyên cấu hình. Nút *Tiếp tục* bị khóa đến khi yêu cầu được duyệt lại. Sau đó người dùng tự bật lại.

### 4.3. Lịch công bố

- Mỗi yêu cầu công bố chỉ có **1 lịch**. Ràng buộc unique `(request_id)` trên bảng lịch.
- Form *Thêm lịch* chỉ liệt kê yêu cầu **Chờ công bố chưa có lịch**. Khi sửa lịch thì không đổi được yêu cầu.
- Xóa riêng lịch: yêu cầu vẫn ở Chờ công bố và có thể tạo lịch mới.

## 5. Dịch vụ API: Ngừng hoạt động

```mermaid
stateDiagram-v2
  RUNNING: Đã duyệt / Đang công khai
  STOPPED: Ngừng hoạt động
  RUNNING --> STOPPED: Ngừng (lý do, hiệu lực ngay)
  STOPPED --> RUNNING: Kích hoạt lại (chỉ xác nhận)
```

- Lưu `status_before_stop`. Kích hoạt lại thì trả về đúng trạng thái này.
- Kết quả khi đơn vị gọi API:

| Trạng thái dịch vụ | HTTP | Body |
|---|---|---|
| Ngừng hoạt động | 410 Gone | `{ "code": "API_DISABLED", "message": "Dịch vụ đã ngừng cung cấp" }` |
| Đã xóa | 404 Not Found | `{ "code": "API_NOT_FOUND", "message": "Dịch vụ không tồn tại" }` |

- Body **không kèm lý do ngừng**.
- **Không thu hồi API key** của đơn vị. Kích hoạt lại thì đơn vị dùng tiếp key cũ.
- Lượt gọi vào dịch vụ đã ngừng vẫn ghi nhật ký khai thác, kết quả *Từ chối – API đã ngừng*.

## 6. Hiển thị lý do ngừng / thu hồi

| Vị trí | Nội dung |
|---|---|
| Danh sách, cột Trạng thái | Nhãn *Ngừng hoạt động* / *Đã thu hồi*. Tooltip: lý do, người thực hiện, thời gian |
| Đầu màn chi tiết | Khung cam *Dịch vụ đã ngừng hoạt động* / *Dữ liệu đã thu hồi công bố*, gồm lý do, người, thời gian. Ẩn khi đã kích hoạt lại |

## 7. Đề xuất kỹ thuật

- API kiểm tra phụ thuộc, gọi khi bấm Xóa: `GET /{loai}/{id}/usages` → `[{ "label": "...", "count": 1, "items": ["..."] }]`.
- `DELETE /{loai}/{id}` → 409 kèm cùng cấu trúc khi còn phụ thuộc.
- Cột bổ sung:
  - mọi bảng chính: `deleted_at`, `deleted_by`;
  - dịch vụ API: `status` thêm `STOPPED`, thêm cột `status_before_stop`;
  - yêu cầu công bố: `status` thêm `SCHEDULED`, `REVOKED`; thêm cột `metadata_id`;
  - lịch công bố: `request_id` unique, `status` có `PAUSED`.
- Bảng log dùng chung: `lifecycle_log(id, entity_type, entity_id, action, reason, actor, created_at)`.
- Phân quyền:
  - Ngừng / Thu hồi / Kích hoạt lại: người quản lý bản ghi và Quản trị hệ thống;
  - Xóa: người tạo bản ghi và Quản trị hệ thống.

## 8. Checklist kiểm thử nhanh

- [ ] API đã có lượt gọi: bấm Xóa bị chặn, kể cả sau khi đã Ngừng hoạt động.
- [ ] API chưa có lượt gọi, đang chạy, có đơn vị đăng ký: bị chặn. Ngừng xong thì xóa được.
- [ ] Xóa API: API cùng mã biến mất ở Quản lý API Cung cấp & Đối soát.
- [ ] Gọi API đã ngừng → 410. Gọi API đã xóa → 404. API key không đổi.
- [ ] Yêu cầu Đã công bố: Xóa bị chặn. Thu hồi xong thì lịch chuyển Tạm dừng và Tiếp tục bị khóa.
- [ ] Yêu cầu còn dịch vụ API (kể cả đã ngừng): Xóa bị chặn.
- [ ] Xóa yêu cầu có lịch: có cảnh báo, lịch bị xóa theo.
- [ ] Duyệt có tích Công bố ngay → Đã công bố. Không tích → Chờ công bố, xuất hiện trong form Thêm lịch.
- [ ] Mỗi yêu cầu chỉ tạo được 1 lịch.
- [ ] Metadata đang hoạt động: khóa Xóa. Còn yêu cầu dùng: bị chặn.
- [ ] Danh mục còn Metadata hoặc yêu cầu (kể cả đã thu hồi): bị chặn. Chờ duyệt: khóa Xóa.
- [ ] Gọi thẳng DELETE khi còn phụ thuộc → 409.
