# Phân tích nâng cấp: Ràng buộc Xóa, Ngừng hoạt động, Thu hồi công bố

> Ngày lập: 11/12/2026 · Áp dụng cho: Danh mục dùng chung, Thiết lập danh mục dữ liệu mở, Công bố dữ liệu mở, Thiết lập điều phối dữ liệu (dịch vụ API).
> Ngoài phạm vi: Cung cấp dữ liệu theo yêu cầu.
> Mẫu giao diện: prototype DLDC_1 (log 285).

## 1. Hiện trạng (khảo sát site dev 79.108.218.162, 11/12/2026)

Hệ thống chặn Xóa **theo trạng thái**, không theo việc bản ghi đã được sử dụng hay chưa.

| Màn hình | Bản nháp | Từ chối | Chờ duyệt | Đã duyệt / Đã công bố |
| :--- | :--- | :--- | :--- | :--- |
| Thiết lập danh mục dữ liệu mở | Xóa được | Xóa được | Khóa sửa, khóa xóa | Khóa xóa, không có cách gỡ |
| Công bố dữ liệu mở | Không có nút Xóa | Không có nút Xóa | Không có nút Xóa | Không có Xóa, không có Thu hồi công bố |
| Thiết lập điều phối (dịch vụ API) | – | – | – | Nút Xóa bị khóa, không có Ngừng hoạt động |

Hệ quả:

- Bản ghi đã duyệt nhưng chưa ai dùng vẫn không xóa được. Dữ liệu thử (TEST…, T_UAT_…) tích tụ trên dev.
- Không gỡ được dữ liệu đã công bố khỏi cổng dữ liệu mở.
- Không dừng được dịch vụ API đã duyệt.

## 2. Quy tắc chung

1. **Xóa theo việc sử dụng.** Khi bấm Xóa, hệ thống kiểm tra bản ghi đã được dùng ở đâu chưa.
   - Chưa được dùng: hiện hộp xác nhận, sau đó xóa.
   - Đã được dùng: không cho xóa. Hiện popup **Không thể xóa**, liệt kê từng nơi đang dùng kèm số lượng và tên (tối đa 5 tên mỗi nhóm), và hướng dẫn cách gỡ.
2. **Bản ghi Chờ duyệt:** khóa nút Xóa (tooltip: *Đang chờ duyệt*).
3. **Ngừng hoạt động / Thu hồi công bố:**
   - Có hiệu lực ngay, **không cần phê duyệt**.
   - **Bắt buộc nhập lý do**, tối đa 500 ký tự.
   - **Kích hoạt lại** (dịch vụ API) cũng không cần duyệt và **không cần nhập lý do** (chỉ xác nhận).
4. **Không gửi thông báo** cho đơn vị khai thác khi ngừng hoặc thu hồi.
5. **Xóa mềm.** Bản ghi bị gỡ khỏi danh sách nhưng vẫn giữ trong CSDL (`deleted_at`, `deleted_by`). Nhật ký khai thác, đối soát và audit log vẫn giữ nguyên.
6. Mọi thao tác Xóa, Ngừng, Kích hoạt lại, Thu hồi đều ghi nhật ký hệ thống (audit log) gồm thời gian, thao tác, người thực hiện và lý do. Màn chi tiết **không hiển thị** bảng lịch sử thao tác.

## 3. Điều kiện "đã được sử dụng" theo từng màn

| Màn hình | Không cho xóa khi đã có… | Muốn xóa thì… |
| :--- | :--- | :--- |
| **Danh mục dùng chung** | (1) API khai thác danh mục; (2) quy tắc xử lý dữ liệu tham chiếu danh mục (*Tham chiếu danh mục*, quy tắc Hợp nhất); (3) quan hệ với danh mục khác (tab Thiết lập quan hệ) | Gỡ danh mục khỏi các nơi trên |
| **Thiết lập danh mục dữ liệu mở** | (1) Metadata gắn với danh mục; (2) yêu cầu công bố dữ liệu thuộc danh mục, kể cả yêu cầu đã thu hồi | Xóa Metadata và yêu cầu công bố của danh mục |
| **Công bố dữ liệu mở** | (1) Yêu cầu **Đã công bố** (đang có trong danh sách chọn khi thiết lập API); (2) còn **dịch vụ API** (Thiết lập điều phối, chưa xóa, bất kể trạng thái) lấy yêu cầu làm nguồn cấp cho Cổng | **Ngừng hoạt động** và **Xóa** dịch vụ API, **Thu hồi công bố**, sau đó xóa |
| **Thiết lập điều phối (dịch vụ API)** | (1) **Đã được khai thác** (đã có lượt gọi, tính trên toàn bộ lịch sử ở *Kiểm soát & giám sát cung cấp → Nhật ký khai thác*) → **không bao giờ được xóa**, kể cả khi đã ngừng; (2) dịch vụ đang chạy có đơn vị đăng ký khai thác nhưng chưa có lượt gọi | (1) Chỉ được **Ngừng hoạt động**; (2) Ngừng hoạt động trước, sau đó xóa |

Dịch vụ API chưa từng được dùng (chưa có đơn vị đăng ký, chưa có lượt gọi) thì xóa ngay, không cần ngừng. Popup chặn xóa không hiển thị số lượt gọi.

Xóa dịch vụ ở Thiết lập điều phối → **mặc định xóa luôn** API cùng mã ở màn *Quản lý API Cung cấp & Đối soát*.

**Chuỗi cung cấp dữ liệu mở:** Danh mục DL mở → Yêu cầu công bố (nguồn dữ liệu) → Dịch vụ API (Thiết lập điều phối) → Cổng dữ liệu mở.

- Cổng nhận dữ liệu **qua dịch vụ API**, không lấy trực tiếp từ màn Yêu cầu công bố.
- Chỉ yêu cầu ở trạng thái **Đã công bố** mới hiện trong danh sách *Chọn tệp dữ liệu mở* khi thiết lập API.
- Chuỗi kế thừa đầy đủ: **Danh mục DL mở → Metadata → Yêu cầu công bố → Dịch vụ API → Cổng**.
  - Form tạo yêu cầu công bố chỉ cho chọn danh mục *Đã phê duyệt* và có ít nhất 1 Metadata *Hoạt động*; ô *Chọn metadata* lấy từ tab Metadata, lọc theo danh mục.
  - Yêu cầu công bố lưu Metadata đã dùng. Xóa Metadata bị chặn khi còn yêu cầu công bố dùng nó (bản ghi cũ chưa lưu Metadata thì đối chiếu theo danh mục).
- Thứ tự xóa đi ngược chuỗi: Dịch vụ API → Yêu cầu công bố → Metadata → Danh mục DL mở.

**Trạng thái yêu cầu công bố & Lịch công bố (khớp site test):**
- Trạng thái: Bản nháp → **Chờ phê duyệt** → (Phê duyệt) → **Đã công bố** nếu tích *Công bố ngay*, ngược lại **Chờ công bố** (chờ Lịch công bố) → Từ chối / Đã thu hồi.
- Mỗi yêu cầu công bố chỉ có **1 lịch**. Form *Thêm lịch* chỉ liệt kê yêu cầu Chờ công bố chưa có lịch; khi sửa lịch không đổi được yêu cầu.
- **Thu hồi** yêu cầu có lịch → lịch tự **Tạm dừng** (giữ cấu hình). Nút *Tiếp tục* bị khóa đến khi yêu cầu được phê duyệt lại; sau đó người dùng tự bật lại.
- **Xóa** yêu cầu (Chờ công bố / Đã thu hồi) có lịch → **xóa luôn lịch**, popup xác nhận có cảnh báo. Xóa riêng lịch thì yêu cầu vẫn Chờ công bố và có thể tạo lịch mới.
- Chờ công bố chưa ra Cổng nên không có Thu hồi.

## 4. Luồng trạng thái mới

### 4.1. Công bố dữ liệu mở: thêm trạng thái **Đã thu hồi**

```
Bản nháp ──Gửi duyệt──► Chờ công bố ──Duyệt──► Đã công bố ──Thu hồi công bố (lý do, không cần duyệt)──► Đã thu hồi
   │                         └─Từ chối──► Từ chối                                                          │
   └── Xóa                                    └── Xóa                       Sửa / Gửi duyệt lại / Xóa ◄────┘
```

Khi thu hồi (giữ đơn giản, không ảnh hưởng luồng cũ):

- Yêu cầu bị gỡ khỏi danh sách *Chọn tệp dữ liệu mở*, nên **không tạo được dịch vụ API mới** từ yêu cầu này.
- Các **dịch vụ API đã thiết lập trước đó không bị ảnh hưởng**, vẫn chạy và vẫn cấp dữ liệu cho Cổng. Muốn gỡ dữ liệu khỏi Cổng thì Ngừng hoạt động dịch vụ API tại Thiết lập điều phối.
- Màn chi tiết dịch vụ API đã liên kết vẫn hiện tên tệp đang liên kết, kèm nhãn *– Đã thu hồi* (không chọn lại được).
- Bản ghi đã thu hồi có thể sửa, gửi duyệt lại (phải qua duyệt như lần đầu) hoặc xóa (khi không còn dịch vụ API liên kết).

### 4.2. Thiết lập điều phối: thêm trạng thái **Ngừng hoạt động**

```
Đã duyệt / Đang công khai ──Ngừng hoạt động (lý do, không cần duyệt)──► Ngừng hoạt động ──Xóa──► (xóa mềm)
                          ◄──Kích hoạt lại (xác nhận, không lý do, không cần duyệt)───┘
```

Kích hoạt lại đưa dịch vụ về trạng thái trước khi ngừng.

### 4.3. Kết quả khi đơn vị gọi API

| Trạng thái dịch vụ | HTTP | Nội dung trả về |
| :--- | :--- | :--- |
| Ngừng hoạt động | **410 Gone** | `{ "code": "API_DISABLED", "message": "Dịch vụ đã ngừng cung cấp" }` |
| Đã xóa | **404 Not Found** | `{ "code": "API_NOT_FOUND", "message": "Dịch vụ không tồn tại" }` |

- Nội dung trả về **không kèm lý do ngừng**.
- Ngừng hoạt động **không ảnh hưởng API key** của tài khoản khai thác: key giữ nguyên, không thu hồi. Chỉ dịch vụ bị chặn (410). Khi Kích hoạt lại, đơn vị gọi tiếp bằng key cũ.
- Lượt gọi vào dịch vụ đã ngừng vẫn ghi nhật ký khai thác với kết quả *Từ chối – API đã ngừng*.
- Nếu hệ thống đang dùng bộ mã lỗi riêng thì ánh xạ theo bộ mã đó.

## 5. Hiển thị lý do ngừng / thu hồi

| Vị trí | Nội dung |
| :--- | :--- |
| Danh sách, cột Trạng thái | Nhãn *Ngừng hoạt động* / *Đã thu hồi*. Rê chuột vào nhãn thì hiện tooltip: lý do, người thực hiện, thời gian |
| Màn chi tiết, đầu màn | Khung thông báo màu cam *Dịch vụ đã ngừng hoạt động* / *Dữ liệu đã thu hồi công bố*, gồm lý do, người thực hiện, thời gian. Ẩn khi đã kích hoạt lại |

## 6. Đề xuất kỹ thuật cho đội dev

- **API kiểm tra phụ thuộc** (gọi khi bấm Xóa): `GET /{loai}/{id}/usages` trả về `[{ "label": "Metadata", "count": 1, "items": ["…"] }]`.
  - Backend **kiểm tra lại** trước khi xóa, không chỉ dựa vào giao diện. Còn phụ thuộc thì trả về **409 Conflict** kèm danh sách nơi đang dùng.
- **Cột bổ sung** cho các bảng chính:
  - `deleted_at`, `deleted_by` (xóa mềm);
  - dịch vụ API: `status` thêm `STOPPED`, `status_before_stop`;
  - công bố: `status` thêm `REVOKED`.
- **Bảng lịch sử thao tác** (dùng chung): `lifecycle_log(id, entity_type, entity_id, action, reason, actor, created_at)`.
- **Danh sách mặc định lọc** `deleted_at IS NULL`. Báo cáo, nhật ký và đối soát vẫn join được bản ghi đã xóa mềm.
- **Phân quyền:**
  - Ngừng hoạt động / Thu hồi / Kích hoạt lại: người quản lý bản ghi và Quản trị hệ thống.
  - Xóa: người tạo bản ghi và Quản trị hệ thống.

## 7. Mẫu trên prototype (log 285)

| Màn hình | File | Dữ liệu mẫu để kiểm tra |
| :--- | :--- | :--- |
| Danh mục dùng chung | `category/CategorySetupPage.tsx`, `components/tabs/SetupTab.tsx`, `categoryConstants.ts` | DM-GIOITINH: có API, quy tắc, quan hệ → không xóa được. DM-DANTOC: chưa dùng → xóa được |
| Thiết lập danh mục dữ liệu mở | `open-data/OpenDataSetupPage.tsx` | ODC001: có Metadata và 3 yêu cầu công bố → không xóa được. Danh mục Chờ duyệt → Xóa bị khóa |
| Công bố dữ liệu mở | `open-data/OpenDataPublishedListPage.tsx` | Dòng *Đã công bố* → Xóa bị chặn, có Thu hồi công bố. *API Danh sách Luật sư Việt Nam* → bị chặn vì có dịch vụ SVC-OD-LUATSU-006. Dòng *Q4-2025* đã thu hồi sẵn |
| Thiết lập điều phối | `provisioning/DataProvisionServiceSetupPage.tsx`, `modals/ProvisionServiceModal.tsx` | SVC-HOTICH-001: có 2 đơn vị và lượt gọi → phải ngừng trước. SVC-LLTP-005: đã ngừng nhưng đã được khai thác → không xóa được. SVC-QTV-007: chưa khai thác → xóa được. SVC-OD-LUATSU-006: dịch vụ cấp dữ liệu mở cho Cổng |
| Thành phần dùng chung | `common/LifecycleGuard.tsx` | Popup *Không thể xóa*, popup nhập lý do, khung thông báo |
