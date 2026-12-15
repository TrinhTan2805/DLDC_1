# Bảng kiểm tra màu nút trên UI — cần xác nhận

> Dùng để kiểm tra trên giao diện (port 3000) sau khi áp chuẩn màu nút theo artifact *Nhóm nút bấm KDL* (chốt 15/12/2026) — xem `compomennt.md` mục 5.1.1 và 5.3.2. Sinh tự động từ script quét code ngày 15/12/2026; số dòng có thể lệch nếu file đã sửa sau đó.

**Cách dùng:** mở màn hình ở cột "Màn hình", tìm nút ở cột "Nút", ghi quyết định vào cột "Chốt".

- Phần A: 14 nút — code đang khác với phân loại tự động (cần xác nhận giữ hay đổi).
- Phần B: 5 mục — tồn từ các lượt trước.
- Phần C: 572 nút — nhãn không có trong artifact, chưa đổi màu.
- Không liệt kê: 110 nút phân trang / số trang / nhãn quá dài, 28 nút nhãn tính lúc chạy.

## A. Nút có màu khác phân loại tự động (Thu thập / Xử lý / dùng chung)

| # | Phân hệ | Màn hình | Vị trí | Nút | Đang là | Script đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Thu Thập Dữ Liệu | Cấu hình kết nối | `pages/collection/ConnectionConfigSection.tsx:144` | Thêm mới | Viền xanh (O) | Xanh đặc (P) || Đã sửa theo đề xuất (15/12/2026) |
| 2 | Thu Thập Dữ Liệu | Cấu hình kết nối | `pages/collection/ConnectionConfigSection.tsx:335` | Xem nhóm tham số | border-[#CBD5E1] bg-white text-[#475569] | Icon Xem #155DFC || Đã sửa theo đề xuất (15/12/2026) |
| 3 | Thu Thập Dữ Liệu | Modal xem dịch vụ | `pages/collection/ViewServiceModal.tsx:547` | Sao chép | bg-white | Icon Tải/Sao chép #0891B2 || Đã sửa theo đề xuất (15/12/2026) |
| 4 | Xử Lý & Chuẩn Hóa Dữ Liệu | Bước Xử lý nguồn của wizard hợp nhất | `pages/processing/merge/MergeSourceRules.tsx:201` | Thêm quy tắc | Viền xanh (O) | Xanh đặc (P) || Đã sửa theo đề xuất (15/12/2026) |
| 5 | Xử Lý & Chuẩn Hóa Dữ Liệu | Chi tiết cơ sở dữ liệu đích | `pages/processing/TargetDatabaseDetailPage.tsx:450` | Lưu tên | text-[#155DFC] | Icon Duyệt #059669 || Đã sửa theo đề xuất (15/12/2026) |
| 6 | Xử Lý & Chuẩn Hóa Dữ Liệu | Xử lý chung (template) | `pages/processing/GenericProcessingPage.tsx:500` | RefreshCw | bg-indigo-50 text-indigo-600 border-indigo-200 | Icon Khác #475569 || Đã sửa theo đề xuất (15/12/2026) |
| 7 | Xử Lý & Chuẩn Hóa Dữ Liệu | Xử lý chung (template) | `pages/processing/GenericProcessingPage.tsx:508` | Trash2 | bg-red-50 text-red-600 border-red-200 | Icon đỏ #DC2626 || Đã sửa theo đề xuất (15/12/2026) |
| 8 | Xử Lý & Chuẩn Hóa Dữ Liệu | Xử lý chung (template) | `pages/processing/GenericProcessingPage.tsx:534` | Xem cơ sở dữ liệu | border-[#CBD5E1] bg-white text-[#334155] | Icon Xem #155DFC || Đã sửa theo đề xuất (15/12/2026) |
| 9 | Xử Lý & Chuẩn Hóa Dữ Liệu | Xử lý chung (template) | `pages/processing/GenericProcessingPage.tsx:730` | Thêm quy tắc | Viền xanh (O) | Xanh đặc (P) || Đã sửa theo đề xuất (15/12/2026) |
| 10 | Xử Lý & Chuẩn Hóa Dữ Liệu | Xử lý chung (template) | `pages/processing/GenericProcessingPage.tsx:970` | Thêm quy tắc | Viền xanh (O) | Xanh đặc (P) || Đã sửa theo đề xuất (15/12/2026) |
| 11 | Xử Lý & Chuẩn Hóa Dữ Liệu | Xử lý chung (template) | `pages/processing/GenericProcessingPage.tsx:1059` | Thêm quy tắc | Viền xanh (O) | Xanh đặc (P) || Đã sửa theo đề xuất (15/12/2026) |
| 12 | Xử Lý & Chuẩn Hóa Dữ Liệu | Xử lý chung (template) | `pages/processing/GenericProcessingPage.tsx:1251` | Thêm quy tắc | Viền xanh (O) | Xanh đặc (P) || Đã sửa theo đề xuất (15/12/2026) |
| 13 | Xử Lý & Chuẩn Hóa Dữ Liệu | Xử lý chung (template) | `pages/processing/GenericProcessingPage.tsx:1353` | Thêm quy tắc | Viền xanh (O) | Xanh đặc (P) || Đã sửa theo đề xuất (15/12/2026) |
| 14 | common | (chưa có trong stauts) AdvancedFilterGroup | `common/AdvancedFilterGroup.tsx:59` | Thêm điều kiện | border-transparent bg-transparent text-[#155DFC] | Viền xanh (O) || Đã sửa theo đề xuất (15/12/2026) |

## B. Mục tồn từ các lượt trước

| # | Phân hệ | Màn hình | Vị trí | Loại | Nút | Câu hỏi / đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Xử Lý & Chuẩn Hóa Dữ Liệu | Xử lý chung (template) — thanh nút icon đầu trang | `pages/processing/GenericProcessingPage.tsx:484` | Icon | Hoàn thành / Chuyển đổi / Cập nhật / Xóa dữ liệu / Thêm lịch biểu | Đang nền nhạt nhiều màu. Theo 8 nhóm: Chuyển đổi → Duyệt #059669; Xóa dữ liệu → đỏ; Hoàn thành → Duyệt; Cập nhật, Lịch biểu → Khác #475569 | |
| 2 | Xử Lý & Chuẩn Hóa Dữ Liệu | Chi tiết cấu hình hợp nhất — thanh nút icon | `pages/processing/merge/DataMergeDetail.tsx:73` | Icon | Thực thi / Xóa dữ liệu / Thêm lịch biểu | Như trên | |
| 3 | Xử Lý & Chuẩn Hóa Dữ Liệu | Wizard hợp nhất | `pages/processing/merge/DataMergeWizard.tsx` | Icon | Bỏ cột · Lên trên | Đang xám (nhóm Khác). "Bỏ cột" có cần đỏ không? | |
| 4 | Danh mục / Quản trị | Icon "Hủy" / "Từ chối" trong bảng | `pages/category/CategoryPage.tsx · pages/admin/GroupManagementPage.tsx` | Icon | Hủy | Đang xám. Đỏ (IE) hay xám? | |
| 5 | Hệ thống | ErrorBoundary | `layout/ErrorBoundary.tsx` | — | — | File mã hóa UTF-16, script chưa đọc được | |

## C. Nhãn chưa có trong artifact (chưa đổi màu)

Sắp xếp theo phân hệ → màn hình. Cột "Đề xuất" là gợi ý của script, **chưa áp dụng**.


### Cung Cấp Dữ Liệu (Data Provision) — Bảng dữ liệu dịch vụ

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 1 | `pages/provisioning/ServiceDataTable.tsx:172` | Icon | RefreshCcw | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Cung cấp DLDC A

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 2 | `pages/provision/DataProvisionDldcAPage.tsx:222` | Chữ | Danh sách dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 3 | `pages/provision/DataProvisionDldcAPage.tsx:262` | Chữ | Nhập | Viền xanh (O) — cùng nhóm Tải lên (G16) | |

### Cung Cấp Dữ Liệu (Data Provision) — Cung cấp danh mục A

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 4 | `pages/provision/DataProvisionCatalogAPage.tsx:251` | Chữ | Danh sách dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 5 | `pages/provision/DataProvisionCatalogAPage.tsx:295` | Chữ | Nhập | Viền xanh (O) — cùng nhóm Tải lên (G16) | |
| 6 | `pages/provision/DataProvisionCatalogAPage.tsx:367` | Chữ | Nhập | Viền xanh (O) — cùng nhóm Tải lên (G16) | |

### Cung Cấp Dữ Liệu (Data Provision) — Cung cấp danh mục B

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 7 | `pages/provision/DataProvisionCatalogBPage.tsx:117` | Chữ | Danh sách dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 8 | `pages/provision/DataProvisionCatalogBPage.tsx:174` | Chữ | Nhập | Viền xanh (O) — cùng nhóm Tải lên (G16) | |

### Cung Cấp Dữ Liệu (Data Provision) — Cung cấp danh mục C

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 9 | `pages/provision/DataProvisionCatalogCPage.tsx:117` | Chữ | Danh sách dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 10 | `pages/provision/DataProvisionCatalogCPage.tsx:174` | Chữ | Nhập | Viền xanh (O) — cùng nhóm Tải lên (G16) | |

### Cung Cấp Dữ Liệu (Data Provision) — Cung cấp danh mục nội bộ

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 11 | `pages/provision/InternalCatalogProvisionPage.tsx:126` | Chữ | Dữ liệu danh mục | Cần PM quy định (nhãn không có trong artifact) | |
| 12 | `pages/provision/InternalCatalogProvisionPage.tsx:136` | Chữ | Metadata | Cần PM quy định (nhãn không có trong artifact) | |
| 13 | `pages/provision/InternalCatalogProvisionPage.tsx:146` | Chữ | Danh sách dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Danh sách dịch vụ cung cấp

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 14 | `pages/provisioning/DataProvisionServicesPage.tsx:278` | Chữ | Thiết lập lại | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Dashboard Cung cấp dữ liệu

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 15 | `pages/provisioning/DataProvisionDashboard.tsx:216` | Icon | ChevronLeft | Icon nhóm Khác #475569 | |
| 16 | `pages/provisioning/DataProvisionDashboard.tsx:223` | Icon | ChevronRight | Icon nhóm Khác #475569 | |

### Cung Cấp Dữ Liệu (Data Provision) — Form các trường API

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 17 | `pages/orchestration/APIFormFields.tsx:253` | Chữ | Add Header | Cần PM quy định (nhãn không có trong artifact) | |
| 18 | `pages/orchestration/APIFormFields.tsx:315` | Chữ | Add Query Param | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Giám sát cung cấp dữ liệu

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 19 | `pages/provisioning/DataProvisionMonitoringPage.tsx:689` | Chữ | Báo cáo thống kê | Cần PM quy định (nhãn không có trong artifact) | |
| 20 | `pages/provisioning/DataProvisionMonitoringPage.tsx:693` | Chữ | Sơ đồ giám sát | Cần PM quy định (nhãn không có trong artifact) | |
| 21 | `pages/provisioning/DataProvisionMonitoringPage.tsx:697` | Chữ | Nhật ký khai thác (Audit Logs) | Cần PM quy định (nhãn không có trong artifact) | |
| 22 | `pages/provisioning/DataProvisionMonitoringPage.tsx:1017` | Icon | Quay lại theo CSDL | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Modal API cung cấp (thêm/sửa)

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 23 | `pages/provisioning/modals/ProvisionApiModal.tsx:424` | Icon | Đính kèm tài liệu | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Modal Bàn giao yêu cầu

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 24 | `pages/provisioning/modals/ProvisionRequestHandoverModal.tsx:65` | Chữ | Tải về | Thanh công cụ: viền xám (N) · file đính kèm: chữ xanh (T) | |

### Cung Cấp Dữ Liệu (Data Provision) — Modal Chi tiết bàn giao

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 25 | `pages/provisioning/modals/ProvisionHandoverDetailModal.tsx:63` | Chữ | Tải về | Thanh công cụ: viền xám (N) · file đính kèm: chữ xanh (T) | |
| 26 | `pages/provisioning/modals/ProvisionHandoverDetailModal.tsx:111` | Chữ | Tải biên bản | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Modal Dịch vụ cung cấp (thêm/sửa)

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 27 | `pages/provisioning/modals/ProvisionServiceModal.tsx:828` | Chữ | Viết câu lệnh (Raw SQL) | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Modal Kiểm soát truy cập

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 28 | `pages/provisioning/modals/ProvisionAccessControlModal.tsx:154` | Chữ | Chọn tất cả | Chữ xanh (T) | |
| 29 | `pages/provisioning/modals/ProvisionAccessControlModal.tsx:162` | Chữ | Bỏ chọn tất cả | Chữ xanh (T) | |
| 30 | `pages/provisioning/modals/ProvisionAccessControlModal.tsx:302` | Chữ | Cấp quyền truy cập | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Modal Review phê duyệt

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 31 | `pages/orchestration/ApprovalReviewModal.tsx:141` | Chữ | Thông tin cấu hình chi tiết | Cần PM quy định (nhãn không có trong artifact) | |
| 32 | `pages/orchestration/ApprovalReviewModal.tsx:245` | Chữ | Yêu cầu bổ sung | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Modal Test API

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 33 | `pages/orchestration/APITestModal.tsx:267` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### Cung Cấp Dữ Liệu (Data Provision) — Modal Thêm dịch vụ cung cấp

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 34 | `pages/orchestration/AddProvisionServiceModal.tsx:717` | Icon | Play | Cần PM quy định (nhãn không có trong artifact) | |
| 35 | `pages/orchestration/AddProvisionServiceModal.tsx:946` | Chữ | Yêu cầu bổ sung | Cần PM quy định (nhãn không có trong artifact) | |
| 36 | `pages/orchestration/AddProvisionServiceModal.tsx:1098` | Chữ | ✓ Xác nhận gửi | Cần PM quy định (nhãn không có trong artifact) | |
| 37 | `pages/orchestration/AddProvisionServiceModal.tsx:1200` | Chữ | Đã hiểu & Đóng | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Modal Trường tính toán

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 38 | `pages/provisioning/modals/CalculatedFieldModal.tsx:330` | Chữ | Mẫu thiết lập nhanh (Presets) | Cần PM quy định (nhãn không có trong artifact) | |
| 39 | `pages/provisioning/modals/CalculatedFieldModal.tsx:342` | Chữ | Tự soạn thảo nâng cao (Advanced) | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Modal Xuất báo cáo

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 40 | `pages/provisioning/modals/ProvisionExportReportModal.tsx:70` | Chữ | Tải xuống báo cáo | Thanh công cụ: viền xám (N) · file đính kèm: chữ xanh (T) | |

### Cung Cấp Dữ Liệu (Data Provision) — Modal Xuất khẩu yêu cầu

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 41 | `pages/provisioning/modals/ProvisionRequestExportModal.tsx:221` | Chữ | Viết câu lệnh (Raw SQL) | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Modal Yêu cầu dữ liệu

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 42 | `pages/provisioning/modals/ProvisionDataRequestModal.tsx:186` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### Cung Cấp Dữ Liệu (Data Provision) — Modal Đối soát API

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 43 | `pages/provisioning/modals/ProvisionReconciliationApiModal.tsx:146` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### Cung Cấp Dữ Liệu (Data Provision) — Quản lý API

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 44 | `pages/orchestration/APIManagementPage.tsx:512` | Chữ | API chủ động | Cần PM quy định (nhãn không có trong artifact) | |
| 45 | `pages/orchestration/APIManagementPage.tsx:761` | Icon | Giám sát | Cần PM quy định (nhãn không có trong artifact) | |
| 46 | `pages/orchestration/APIManagementPage.tsx:791` | Chữ | JSON | Cần PM quy định (nhãn không có trong artifact) | |
| 47 | `pages/orchestration/APIManagementPage.tsx:798` | Chữ | CSV | Cần PM quy định (nhãn không có trong artifact) | |
| 48 | `pages/orchestration/APIManagementPage.tsx:805` | Chữ | XML | Cần PM quy định (nhãn không có trong artifact) | |
| 49 | `pages/orchestration/APIManagementPage.tsx:812` | Chữ | Excel | Cần PM quy định (nhãn không có trong artifact) | |
| 50 | `pages/orchestration/APIManagementPage.tsx:837` | Icon | Công bố | Cần PM quy định (nhãn không có trong artifact) | |
| 51 | `pages/orchestration/APIManagementPage.tsx:995` | Chữ | Công bố | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Quản lý API cung cấp dữ liệu

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 52 | `pages/provisioning/DataProvisionApiManagementPage.tsx:966` | Chữ | Cấp quyền mới | Cần PM quy định (nhãn không có trong artifact) | |
| 53 | `pages/provisioning/DataProvisionApiManagementPage.tsx:1313` | Chữ | Đã lưu & Đóng | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Tab Tài liệu API

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 54 | `pages/provisioning/tabs/ApiDocumentationTab.tsx:82` | Icon | ChevronRight | Icon nhóm Khác #475569 | |

### Cung Cấp Dữ Liệu (Data Provision) — Thiết lập dịch vụ (phiên bản cập nhật)

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 55 | `pages/orchestration/ServiceSetupPageUpdated.tsx:946` | Chữ | Thiết lập dịch vụ | Cần PM quy định (nhãn không có trong artifact) | |
| 56 | `pages/orchestration/ServiceSetupPageUpdated.tsx:957` | Chữ | Quản lý phiên bản API | Cần PM quy định (nhãn không có trong artifact) | |
| 57 | `pages/orchestration/ServiceSetupPageUpdated.tsx:967` | Chữ | Giám sát & Log | Cần PM quy định (nhãn không có trong artifact) | |
| 58 | `pages/orchestration/ServiceSetupPageUpdated.tsx:1075` | Icon | Filter | Cần PM quy định (nhãn không có trong artifact) | |
| 59 | `pages/orchestration/ServiceSetupPageUpdated.tsx:1388` | Icon | Filter | Cần PM quy định (nhãn không có trong artifact) | |
| 60 | `pages/orchestration/ServiceSetupPageUpdated.tsx:1635` | Chữ | Đang xử lý... | Cần PM quy định (nhãn không có trong artifact) | |
| 61 | `pages/orchestration/ServiceSetupPageUpdated.tsx:1640` | Chữ | Đã công khai | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Thiết lập dịch vụ cung cấp

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 62 | `pages/provisioning/DataProvisionServiceSetupPage.tsx:297` | Chữ | Thiết lập dịch vụ | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Xem tài liệu API

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 63 | `pages/provisioning/PreviewApiDocsPage.tsx:141` | Chữ | In tài liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 64 | `pages/provisioning/PreviewApiDocsPage.tsx:242` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### Cung Cấp Dữ Liệu (Data Provision) — Yêu cầu sử dụng dữ liệu

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 65 | `pages/provisioning/DataProvisionRequestPage.tsx:394` | Chữ | Tiếp nhận yêu cầu ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 66 | `pages/provisioning/DataProvisionRequestPage.tsx:398` | Chữ | Tra cứu & Kết xuất ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 67 | `pages/provisioning/DataProvisionRequestPage.tsx:402` | Chữ | Bàn giao dữ liệu ( ) | Cần PM quy định (nhãn không có trong artifact) | |

### Cung Cấp Dữ Liệu (Data Provision) — Đối soát cung cấp

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 68 | `pages/provisioning/DataReconciliationPage.tsx:125` | Chữ | Danh sách đối soát | Cần PM quy định (nhãn không có trong artifact) | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Báo cáo danh sách

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 69 | `pages/category/reports/CategoryReportListPage.tsx:255` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |
| 70 | `pages/category/reports/CategoryReportListPage.tsx:328` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Báo cáo khai thác

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 71 | `pages/category/reports/CategoryReportExploitationPage.tsx:286` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Báo cáo thống kê tổng hợp

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 72 | `pages/category/CategoryStatisticsReportPage.tsx:160` | Chữ | Báo cáo thống kê | Cần PM quy định (nhãn không có trong artifact) | |
| 73 | `pages/category/CategoryStatisticsReportPage.tsx:171` | Chữ | Báo cáo phân loại | Cần PM quy định (nhãn không có trong artifact) | |
| 74 | `pages/category/CategoryStatisticsReportPage.tsx:182` | Chữ | Thống kê lượt truy cập | Cần PM quy định (nhãn không có trong artifact) | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Báo cáo trạng thái

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 75 | `pages/category/reports/CategoryReportStatusPage.tsx:221` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Danh sách đã công bố

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 76 | `pages/category/CategoryPublishedListPage.tsx:324` | Icon | Công bố danh mục | Cần PM quy định (nhãn không có trong artifact) | |
| 77 | `pages/category/CategoryPublishedListPage.tsx:379` | Chữ | × | Cần PM quy định (nhãn không có trong artifact) | |
| 78 | `pages/category/CategoryPublishedListPage.tsx:443` | Chữ | Tải | Cần PM quy định (nhãn không có trong artifact) | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Modal Cấu hình công bố

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 79 | `pages/category/modals/PublishConfigModal.tsx:131` | Chữ | Công bố danh mục | Cần PM quy định (nhãn không có trong artifact) | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Modal Hủy công bố

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 80 | `pages/category/modals/UnpublishModal.tsx:174` | Chữ | Thoát | Cần PM quy định (nhãn không có trong artifact) | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Modal Lưu trữ bản ghi

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 81 | `pages/category/modals/ArchiveRecordModal.tsx:83` | Icon | Xác nhận | Cần PM quy định (nhãn không có trong artifact) | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Modal Review phê duyệt

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 82 | `pages/category/modals/ReviewApprovalModal.tsx:188` | Icon | Đồng ý trường này | Cần PM quy định (nhãn không có trong artifact) | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Modal Wizard tạo danh mục mới

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 83 | `pages/category/modals/CategoryWizardModal.tsx:187` | Chữ | Bước | Cần PM quy định (nhãn không có trong artifact) | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Tab Phê duyệt

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 84 | `pages/category/tabs/ApprovalTab.tsx:116` | Icon | Icon | Cần PM quy định (nhãn không có trong artifact) | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Tab Quan hệ thực thể

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 85 | `pages/category/tabs/RelationshipsTab.tsx:540` | Icon | Send | Cần PM quy định (nhãn không có trong artifact) | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Tab Thuộc tính

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 86 | `pages/category/tabs/AttributesTab.tsx:858` | Chữ | Sử dụng liên kết bảng (Join) | Cần PM quy định (nhãn không có trong artifact) | |
| 87 | `pages/category/tabs/AttributesTab.tsx:1582` | Chữ | Đã hiểu và đóng | Cần PM quy định (nhãn không có trong artifact) | |
| 88 | `pages/category/tabs/AttributesTab.tsx:1661` | Chữ | Sử dụng liên kết bảng (Join) | Cần PM quy định (nhãn không có trong artifact) | |

### Danh Mục Dùng Chung (Danh Mục Btp) — Thiết lập danh mục (phiên bản mới)

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 89 | `pages/category/CategorySetupPageNew.tsx:221` | Chữ | Thiết lập | Cần PM quy định (nhãn không có trong artifact) | |
| 90 | `pages/category/CategorySetupPageNew.tsx:251` | Chữ | Báo cáo và tìm kiếm | Cần PM quy định (nhãn không có trong artifact) | |
| 91 | `pages/category/CategorySetupPageNew.tsx:261` | Chữ | Thu thập số liệu thống kê | Cần PM quy định (nhãn không có trong artifact) | |
| 92 | `pages/category/CategorySetupPageNew.tsx:428` | Icon | Thêm cột mới | Cần PM quy định (nhãn không có trong artifact) | |

### Dashboard.tsx — (chưa có trong stauts) Dashboard

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 93 | `Dashboard.tsx:74` | Icon | Menu | Cần PM quy định (nhãn không có trong artifact) | |
| 94 | `Dashboard.tsx:99` | Icon | Hành động | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Chủ (Master Data) — Báo cáo Master Data

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 95 | `pages/master-data/MasterDataReportsPage.tsx:529` | Chữ | Tra cứu dữ liệu chủ | Cần PM quy định (nhãn không có trong artifact) | |
| 96 | `pages/master-data/MasterDataReportsPage.tsx:537` | Chữ | Báo cáo sử dụng dữ liệu chủ | Cần PM quy định (nhãn không có trong artifact) | |
| 97 | `pages/master-data/MasterDataReportsPage.tsx:545` | Chữ | Báo cáo vòng đời dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 98 | `pages/master-data/MasterDataReportsPage.tsx:665` | Chữ | In | Cần PM quy định (nhãn không có trong artifact) | |
| 99 | `pages/master-data/MasterDataReportsPage.tsx:669` | Chữ | Excel | Cần PM quy định (nhãn không có trong artifact) | |
| 100 | `pages/master-data/MasterDataReportsPage.tsx:673` | Chữ | PDF | Cần PM quy định (nhãn không có trong artifact) | |
| 101 | `pages/master-data/MasterDataReportsPage.tsx:1401` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### Dữ Liệu Chủ (Master Data) — Chi tiết mục dữ liệu Cập nhật Master Data

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 102 | `pages/master-data/MasterDataUpdateItemPage.tsx:898` | Icon | Badge | Cần PM quy định (nhãn không có trong artifact) | |
| 103 | `pages/master-data/MasterDataUpdateItemPage.tsx:943` | Chữ | Đang hoạt động ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 104 | `pages/master-data/MasterDataUpdateItemPage.tsx:1687` | Chữ | Nhóm | Cần PM quy định (nhãn không có trong artifact) | |
| 105 | `pages/master-data/MasterDataUpdateItemPage.tsx:1862` | Chữ | Bắt đầu đồng bộ | Xanh đặc (P) — tác vụ chính G19 | |

### Dữ Liệu Chủ (Master Data) — Công bố Master Data

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 106 | `pages/master-data/MasterDataPublishPage.tsx:283` | Icon | Globe | Cần PM quy định (nhãn không có trong artifact) | |
| 107 | `pages/master-data/MasterDataPublishPage.tsx:364` | Chữ | Gỡ công khai | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Chủ (Master Data) — Phê duyệt Master Data

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 108 | `pages/master-data/MasterDataApprovalPage.tsx:200` | Chữ | Chờ duyệt ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 109 | `pages/master-data/MasterDataApprovalPage.tsx:210` | Chữ | Đã duyệt ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 110 | `pages/master-data/MasterDataApprovalPage.tsx:230` | Chữ | Tất cả ( ) | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Chủ (Master Data) — Quản lý Master Data tổng

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 111 | `pages/master-data/MasterDataManagementPage.tsx:95` | Chữ | Quản lý dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 112 | `pages/master-data/MasterDataManagementPage.tsx:105` | Chữ | Tra cứu | Cần PM quy định (nhãn không có trong artifact) | |
| 113 | `pages/master-data/MasterDataManagementPage.tsx:115` | Chữ | Báo cáo | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Chủ (Master Data) — Quản lý quy mô / tỉ lệ

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 114 | `pages/master-data/MasterDataScaleManagementPage.tsx:1122` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### Dữ Liệu Chủ (Master Data) — Tab Lịch sử thay đổi

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 115 | `pages/master-data/HistoryTab.tsx:260` | Chữ | 📋 Danh sách | Cần PM quy định (nhãn không có trong artifact) | |
| 116 | `pages/master-data/HistoryTab.tsx:270` | Chữ | 📅 Timeline | Cần PM quy định (nhãn không có trong artifact) | |
| 117 | `pages/master-data/HistoryTab.tsx:659` | Chữ | Khôi phục version này | Viền xám (N) — chưa có trong artifact | |
| 118 | `pages/master-data/HistoryTab.tsx:697` | Chữ | ✕ Đóng | Cần PM quy định (nhãn không có trong artifact) | |
| 119 | `pages/master-data/HistoryTab.tsx:775` | Chữ | ✕ Đóng | Cần PM quy định (nhãn không có trong artifact) | |
| 120 | `pages/master-data/HistoryTab.tsx:887` | Chữ | 📅 Xem Timeline | Cần PM quy định (nhãn không có trong artifact) | |
| 121 | `pages/master-data/HistoryTab.tsx:924` | Chữ | ✕ Đóng | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Chủ (Master Data) — Tab Phê duyệt

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 122 | `pages/master-data/ApprovalTab.tsx:941` | Icon | Icon | Cần PM quy định (nhãn không có trong artifact) | |
| 123 | `pages/master-data/ApprovalTab.tsx:972` | Icon | Giải thích ngày hiệu lực | Cần PM quy định (nhãn không có trong artifact) | |
| 124 | `pages/master-data/ApprovalTab.tsx:1402` | Icon | CheckCircle2 | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Chủ (Master Data) — Tab Quy tắc gộp

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 125 | `pages/master-data/MergeRulesManagementTab.tsx:1051` | Icon | Lên | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Chủ (Master Data) — Tab Review cập nhật

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 126 | `pages/master-data/MasterDataUpdateReviewTab.tsx:258` | Chữ | Danh sách dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 127 | `pages/master-data/MasterDataUpdateReviewTab.tsx:285` | Chữ | Danh sách dữ liệu cảnh báo | Cần PM quy định (nhãn không có trong artifact) | |
| 128 | `pages/master-data/MasterDataUpdateReviewTab.tsx:339` | Chữ | Bỏ chọn tất cả | Chữ xanh (T) | |
| 129 | `pages/master-data/MasterDataUpdateReviewTab.tsx:363` | Chữ | Nhập | Viền xanh (O) — cùng nhóm Tải lên (G16) | |
| 130 | `pages/master-data/MasterDataUpdateReviewTab.tsx:443` | Icon | Khôi phục | Viền xám (N) — chưa có trong artifact | |

### Dữ Liệu Chủ (Master Data) — Trang Master Data chính

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 131 | `pages/master-data/MasterDataAPage.tsx:393` | Chữ | Danh sách dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 132 | `pages/master-data/MasterDataAPage.tsx:481` | Chữ | Nhập | Viền xanh (O) — cùng nhóm Tải lên (G16) | |
| 133 | `pages/master-data/MasterDataAPage.tsx:538` | Chữ | Khôi phục | Viền xám (N) — chưa có trong artifact | |
| 134 | `pages/master-data/MasterDataAPage.tsx:546` | Chữ | Bỏ chọn tất cả | Chữ xanh (T) | |
| 135 | `pages/master-data/MasterDataAPage.tsx:645` | Icon | Khôi phục | Viền xám (N) — chưa có trong artifact | |
| 136 | `pages/master-data/MasterDataAPage.tsx:736` | Icon | Chi tiết nguồn | Cần PM quy định (nhãn không có trong artifact) | |
| 137 | `pages/master-data/MasterDataAPage.tsx:940` | Chữ | ✕ Đóng | Cần PM quy định (nhãn không có trong artifact) | |
| 138 | `pages/master-data/MasterDataAPage.tsx:1088` | Chữ | ✕ Đóng | Cần PM quy định (nhãn không có trong artifact) | |
| 139 | `pages/master-data/MasterDataAPage.tsx:1206` | Chữ | ✕ Đóng | Cần PM quy định (nhãn không có trong artifact) | |
| 140 | `pages/master-data/MasterDataAPage.tsx:1295` | Chữ | ✕ Đóng | Cần PM quy định (nhãn không có trong artifact) | |
| 141 | `pages/master-data/MasterDataAPage.tsx:1354` | Chữ | v | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Chủ (Master Data) — Trang Master Data tổng

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 142 | `pages/master-data-list/MasterDataPage.tsx:91` | Chữ | Import | Viền xanh (O) — cùng nhóm Tải lên (G16) | |
| 143 | `pages/master-data-list/MasterDataPage.tsx:115` | Chữ | Tổng số bản ghi | Cần PM quy định (nhãn không có trong artifact) | |
| 144 | `pages/master-data-list/MasterDataPage.tsx:124` | Chữ | Đang hoạt động | Cần PM quy định (nhãn không có trong artifact) | |
| 145 | `pages/master-data-list/MasterDataPage.tsx:212` | Icon | ChevronUp | Icon nhóm Khác #475569 | |

### Dữ Liệu Chủ (Master Data) — Trang danh sách tổng hợp

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 146 | `pages/master-data-list/MasterDataListPage.tsx:284` | Chữ | Thiết lập | Cần PM quy định (nhãn không có trong artifact) | |
| 147 | `pages/master-data-list/MasterDataListPage.tsx:317` | Chữ | Báo cáo và tìm kiếm | Cần PM quy định (nhãn không có trong artifact) | |
| 148 | `pages/master-data-list/MasterDataListPage.tsx:328` | Chữ | Thu thập số liệu thống kê | Cần PM quy định (nhãn không có trong artifact) | |
| 149 | `pages/master-data-list/MasterDataListPage.tsx:360` | Chữ | Tổng dữ liệu chủ | Cần PM quy định (nhãn không có trong artifact) | |
| 150 | `pages/master-data-list/MasterDataListPage.tsx:376` | Chữ | Đang hoạt động | Cần PM quy định (nhãn không có trong artifact) | |
| 151 | `pages/master-data-list/MasterDataListPage.tsx:392` | Chữ | Dữ liệu chuẩn | Cần PM quy định (nhãn không có trong artifact) | |
| 152 | `pages/master-data-list/MasterDataListPage.tsx:408` | Chữ | Dữ liệu tham chiếu | Cần PM quy định (nhãn không có trong artifact) | |
| 153 | `pages/master-data-list/MasterDataListPage.tsx:565` | Chữ | Chờ duyệt | Cần PM quy định (nhãn không có trong artifact) | |
| 154 | `pages/master-data-list/MasterDataListPage.tsx:581` | Chữ | Đã duyệt | Cần PM quy định (nhãn không có trong artifact) | |
| 155 | `pages/master-data-list/MasterDataListPage.tsx:744` | Chữ | Tổng dữ liệu đã công khai | Cần PM quy định (nhãn không có trong artifact) | |
| 156 | `pages/master-data-list/MasterDataListPage.tsx:776` | Chữ | Riêng tư | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Chủ (Master Data) — Wizard tạo Master Data

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 157 | `pages/master-data/MasterDataWizard.tsx:1431` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |
| 158 | `pages/master-data/MasterDataWizard.tsx:1664` | Chữ | Chọn trường từ Kho DLDC | Cần PM quy định (nhãn không có trong artifact) | |
| 159 | `pages/master-data/MasterDataWizard.tsx:1671` | Chữ | Tự thêm mới từng trường | Cần PM quy định (nhãn không có trong artifact) | |
| 160 | `pages/master-data/MasterDataWizard.tsx:2427` | Icon | Lên | Cần PM quy định (nhãn không có trong artifact) | |
| 161 | `pages/master-data/MasterDataWizard.tsx:2780` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### Dữ Liệu Mở (Open Data) — Báo cáo dữ liệu mở

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 162 | `pages/open-data/OpenDataReportPage.tsx:84` | Chữ | Báo cáo | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Mở (Open Data) — Công bố dữ liệu mở

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 163 | `pages/open-data/OpenDataPublishPage.tsx:276` | Chữ | Copy | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Mở (Open Data) — Phê duyệt dữ liệu mở

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 164 | `pages/open-data/OpenDataApprovalPage.tsx:205` | Chữ | Chờ duyệt ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 165 | `pages/open-data/OpenDataApprovalPage.tsx:215` | Chữ | Đã phê duyệt ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 166 | `pages/open-data/OpenDataApprovalPage.tsx:235` | Chữ | Tất cả ( ) | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Mở (Open Data) — Quy tắc cập nhật dữ liệu mở

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 167 | `pages/open-data/OpenDataUpdateRulesPage.tsx:557` | Chữ | Bỏ chọn tất cả | Chữ xanh (T) | |
| 168 | `pages/open-data/OpenDataUpdateRulesPage.tsx:967` | Chữ | + Thêm | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Mở (Open Data) — Tab Lịch sử phiên bản

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 169 | `pages/open-data-category/tabs/VersionHistoryTab.tsx:54` | Chữ | Chi tiết phiên bản | Cần PM quy định (nhãn không có trong artifact) | |
| 170 | `pages/open-data-category/tabs/VersionHistoryTab.tsx:73` | Icon | Quay lại danh sách | Cần PM quy định (nhãn không có trong artifact) | |
| 171 | `pages/open-data-category/tabs/VersionHistoryTab.tsx:130` | Icon | RotateCcw | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Mở (Open Data) — Thanh hành động

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 172 | `pages/open-data-category/OpenDataCategoryActions.tsx:18` | Chữ | Import | Viền xanh (O) — cùng nhóm Tải lên (G16) | |

### Dữ Liệu Mở (Open Data) — Thanh tab

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 173 | `pages/open-data-category/OpenDataCategoryTabBar.tsx:13` | Chữ | Tệp dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Mở (Open Data) — Thiết lập danh mục dữ liệu mở

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 174 | `pages/open-data/OpenDataSetupPage.tsx:1321` | Icon | Plus | Cần PM quy định (nhãn không có trong artifact) | |
| 175 | `pages/open-data/OpenDataSetupPage.tsx:3575` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |
| 176 | `pages/open-data-category/OpenDataCategorySetupPage.tsx:288` | Chữ | Thiết lập | Cần PM quy định (nhãn không có trong artifact) | |
| 177 | `pages/open-data-category/OpenDataCategorySetupPage.tsx:318` | Chữ | Báo cáo và tìm kiếm | Cần PM quy định (nhãn không có trong artifact) | |
| 178 | `pages/open-data-category/OpenDataCategorySetupPage.tsx:328` | Chữ | Thu thập số liệu thống kê | Cần PM quy định (nhãn không có trong artifact) | |
| 179 | `pages/open-data-category/OpenDataCategorySetupPage.tsx:359` | Chữ | Tổng danh mục | Cần PM quy định (nhãn không có trong artifact) | |
| 180 | `pages/open-data-category/OpenDataCategorySetupPage.tsx:374` | Chữ | Đang hoạt động | Cần PM quy định (nhãn không có trong artifact) | |
| 181 | `pages/open-data-category/OpenDataCategorySetupPage.tsx:389` | Chữ | Danh mục chuẩn | Cần PM quy định (nhãn không có trong artifact) | |
| 182 | `pages/open-data-category/OpenDataCategorySetupPage.tsx:404` | Chữ | Danh mục tham chiếu | Cần PM quy định (nhãn không có trong artifact) | |
| 183 | `pages/open-data-category/OpenDataCategorySetupPage.tsx:554` | Chữ | Chờ duyệt | Cần PM quy định (nhãn không có trong artifact) | |
| 184 | `pages/open-data-category/OpenDataCategorySetupPage.tsx:569` | Chữ | Đã duyệt | Cần PM quy định (nhãn không có trong artifact) | |
| 185 | `pages/open-data-category/OpenDataCategorySetupPage.tsx:721` | Chữ | Tổng đã công khai | Cần PM quy định (nhãn không có trong artifact) | |
| 186 | `pages/open-data-category/OpenDataCategorySetupPage.tsx:736` | Chữ | Đang công khai | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Mở (Open Data) — Thống kê dữ liệu mở

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 187 | `pages/open-data/OpenDataStatisticsPage.tsx:174` | Chữ | Excel | Cần PM quy định (nhãn không có trong artifact) | |
| 188 | `pages/open-data/OpenDataStatisticsPage.tsx:175` | Chữ | PDF | Cần PM quy định (nhãn không có trong artifact) | |
| 189 | `pages/open-data/OpenDataStatisticsPage.tsx:205` | Chữ | Xử lý Dữ liệu | Xanh đặc (P) — tác vụ chính G19 | |
| 190 | `pages/open-data/OpenDataStatisticsPage.tsx:206` | Chữ | Excel | Cần PM quy định (nhãn không có trong artifact) | |
| 191 | `pages/open-data/OpenDataStatisticsPage.tsx:207` | Chữ | PDF | Cần PM quy định (nhãn không có trong artifact) | |
| 192 | `pages/open-data/OpenDataStatisticsPage.tsx:292` | Icon | FileIcon | Cần PM quy định (nhãn không có trong artifact) | |
| 193 | `pages/open-data/OpenDataStatisticsPage.tsx:368` | Chữ | Báo cáo thống kê | Cần PM quy định (nhãn không có trong artifact) | |
| 194 | `pages/open-data/OpenDataStatisticsPage.tsx:374` | Chữ | Báo cáo phân loại | Cần PM quy định (nhãn không có trong artifact) | |
| 195 | `pages/open-data/OpenDataStatisticsPage.tsx:380` | Chữ | Thống kê lượt truy cập | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Mở (Open Data) — Trang danh mục dữ liệu mở công khai

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 196 | `pages/open-data-category/OpenDataCategoryPage.tsx:650` | Chữ | Thông tin danh mục | Cần PM quy định (nhãn không có trong artifact) | |
| 197 | `pages/open-data-category/OpenDataCategoryPage.tsx:654` | Chữ | Thông tin Metadata | Cần PM quy định (nhãn không có trong artifact) | |
| 198 | `pages/open-data-category/OpenDataCategoryPage.tsx:658` | Chữ | Thông tin giấy phép | Cần PM quy định (nhãn không có trong artifact) | |
| 199 | `pages/open-data-category/OpenDataCategoryPage.tsx:1386` | Chữ | Thông tin chung | Cần PM quy định (nhãn không có trong artifact) | |
| 200 | `pages/open-data-category/OpenDataCategoryPage.tsx:1394` | Chữ | Dữ liệu nguồn | Cần PM quy định (nhãn không có trong artifact) | |
| 201 | `pages/open-data-category/OpenDataCategoryPage.tsx:1778` | Chữ | Lấy từ API | Cần PM quy định (nhãn không có trong artifact) | |

### Dữ Liệu Mở (Open Data) — Yêu cầu công bố & Danh sách đề xuất

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 202 | `pages/open-data/OpenDataPublishedListPage.tsx:1709` | Chữ | Yêu cầu công bố | Cần PM quy định (nhãn không có trong artifact) | |
| 203 | `pages/open-data/OpenDataPublishedListPage.tsx:1730` | Chữ | Lịch công bố | Cần PM quy định (nhãn không có trong artifact) | |
| 204 | `pages/open-data/OpenDataPublishedListPage.tsx:2626` | Chữ | Thông tin chung | Cần PM quy định (nhãn không có trong artifact) | |
| 205 | `pages/open-data/OpenDataPublishedListPage.tsx:2633` | Chữ | Thiết lập dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 206 | `pages/open-data/OpenDataPublishedListPage.tsx:2964` | Chữ | Sử dụng liên kết bảng (Join) | Cần PM quy định (nhãn không có trong artifact) | |

### GrantPermissionModal.tsx — (chưa có trong stauts) GrantPermissionModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 207 | `GrantPermissionModal.tsx:589` | Chữ | + Thêm IP | Cần PM quy định (nhãn không có trong artifact) | |

### QuickAccess.tsx — (chưa có trong stauts) QuickAccess

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 208 | `QuickAccess.tsx:53` | Chữ | Số lượng: | Cần PM quy định (nhãn không có trong artifact) | |

### Quản Trị Hệ Thống — Cấu hình hệ thống

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 209 | `pages/admin/SystemConfigPage.tsx:325` | Chữ | Hàng ngày | Cần PM quy định (nhãn không có trong artifact) | |
| 210 | `pages/admin/SystemConfigPage.tsx:335` | Chữ | Hàng tuần | Cần PM quy định (nhãn không có trong artifact) | |
| 211 | `pages/admin/SystemConfigPage.tsx:345` | Chữ | Hàng tháng | Cần PM quy định (nhãn không có trong artifact) | |

### Quản Trị Hệ Thống — Cấu hình lưu trữ nhật ký

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 212 | `pages/admin/LogRetentionConfigPage.tsx:361` | Chữ | Quản lý thời gian lưu trữ nhật ký | Cần PM quy định (nhãn không có trong artifact) | |

### Quản Trị Hệ Thống — Nhật ký lỗi hệ thống

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 213 | `pages/admin/ErrorLogPage.tsx:602` | Chữ | Đánh dấu đã xử lý | Viền xám (N) — chưa có trong artifact | |
| 214 | `pages/admin/ErrorLogPage.tsx:606` | Chữ | Copy Stack Trace | Cần PM quy định (nhãn không có trong artifact) | |

### Quản Trị Hệ Thống — Nhật ký thay đổi cấu hình

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 215 | `pages/admin/ConfigChangeLogPage.tsx:296` | Chữ | Nhật ký thay đổi cấu hình | Cần PM quy định (nhãn không có trong artifact) | |
| 216 | `pages/admin/ConfigChangeLogPage.tsx:306` | Chữ | Quản lý thời gian lưu trữ nhật ký | Cần PM quy định (nhãn không có trong artifact) | |

### Quản Trị Hệ Thống — Nhật ký truy cập

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 217 | `pages/admin/AccessLogPage.tsx:732` | Chữ | Nhật ký truy cập | Cần PM quy định (nhãn không có trong artifact) | |
| 218 | `pages/admin/AccessLogPage.tsx:742` | Chữ | Nhật ký đăng nhập | Cần PM quy định (nhãn không có trong artifact) | |

### Quản Trị Hệ Thống — Quản lý người dùng

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 219 | `pages/admin/UserManagementPage.tsx:738` | Icon | Đổi vai trò | Cần PM quy định (nhãn không có trong artifact) | |
| 220 | `pages/admin/UserManagementPage.tsx:748` | Chữ | Chọn vai trò | Cần PM quy định (nhãn không có trong artifact) | |

### Quản Trị Hệ Thống — Quản lý nhóm & phân quyền

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 221 | `pages/admin/GroupManagementPage.tsx:1363` | Chữ | Chi tiết | Cần PM quy định (nhãn không có trong artifact) | |

### Quản Trị Hệ Thống — Quản lý vai trò

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 222 | `pages/admin/RoleManagementPage.tsx:911` | Chữ | Người dùng | Cần PM quy định (nhãn không có trong artifact) | |
| 223 | `pages/admin/RoleManagementPage.tsx:919` | Chữ | Nhóm người dùng | Cần PM quy định (nhãn không có trong artifact) | |
| 224 | `pages/admin/RoleManagementPage.tsx:1026` | Chữ | Ghi nhận mối quan hệ | Cần PM quy định (nhãn không có trong artifact) | |

### Quản Trị Hệ Thống — Sao lưu & Phục hồi

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 225 | `pages/admin/BackupPage.tsx:227` | Icon | Play | Cần PM quy định (nhãn không có trong artifact) | |

### Quản Trị Hệ Thống — Thống kê hệ thống

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 226 | `pages/admin/StatisticsPage.tsx:283` | Chữ | In | Cần PM quy định (nhãn không có trong artifact) | |
| 227 | `pages/admin/StatisticsPage.tsx:434` | Chữ | Biểu đồ | Cần PM quy định (nhãn không có trong artifact) | |
| 228 | `pages/admin/StatisticsPage.tsx:444` | Chữ | Dạng bảng | Cần PM quy định (nhãn không có trong artifact) | |

### Thu Thập Dữ Liệu — Cấu hình kết nối

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 229 | `pages/collection/ConnectionConfigSection.tsx:49` | Icon | Info | Cần PM quy định (nhãn không có trong artifact) | |
| 230 | `pages/collection/ConnectionConfigSection.tsx:226` | Chữ | Thông tin mở rộng | Cần PM quy định (nhãn không có trong artifact) | |
| 231 | `pages/collection/ConnectionConfigSection.tsx:273` | Chữ | Định dạng JSON | Cần PM quy định (nhãn không có trong artifact) | |
| 232 | `pages/collection/ConnectionConfigSection.tsx:551` | Chữ | Định dạng JSON | Cần PM quy định (nhãn không có trong artifact) | |

### Thu Thập Dữ Liệu — Danh sách thiết lập dịch vụ thu thập

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 233 | `pages/collection/CollectionSetupPage.tsx:267` | Chữ | Thiết lập dịch vụ | Cần PM quy định (nhãn không có trong artifact) | |
| 234 | `pages/collection/CollectionSetupPage.tsx:277` | Chữ | Quản lý nhật ký | Cần PM quy định (nhãn không có trong artifact) | |

### Thu Thập Dữ Liệu — Modal xem dịch vụ

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 235 | `pages/collection/ViewServiceModal.tsx:151` | Chữ | Sửa cấu trúc | Cần PM quy định (nhãn không có trong artifact) | |
| 236 | `pages/collection/ViewServiceModal.tsx:940` | Icon | Database | Cần PM quy định (nhãn không có trong artifact) | |
| 237 | `pages/collection/ViewServiceModal.tsx:1140` | Icon | Quay lại | Cần PM quy định (nhãn không có trong artifact) | |

### Thu Thập Dữ Liệu — Quản lý nhật ký thu thập

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 238 | `pages/collection/LogManagement.tsx:452` | Icon | Monitor | Cần PM quy định (nhãn không có trong artifact) | |

### Thu Thập Dữ Liệu — Sidebar phụ

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 239 | `pages/collection/InnerSidebar.tsx:63` | Chữ | . | Cần PM quy định (nhãn không có trong artifact) | |
| 240 | `pages/collection/InnerSidebar.tsx:132` | Chữ | ( ) | Cần PM quy định (nhãn không có trong artifact) | |

### Thu Thập Dữ Liệu — Xem dữ liệu đã thu thập

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 241 | `pages/collection/ViewCollectedDataPage.tsx:111` | Chữ | Trong ngành | Cần PM quy định (nhãn không có trong artifact) | |
| 242 | `pages/collection/ViewCollectedDataPage.tsx:119` | Chữ | Ngoài ngành | Cần PM quy định (nhãn không có trong artifact) | |
| 243 | `pages/collection/ViewCollectedDataPage.tsx:182` | Icon | LayoutGrid | Cần PM quy định (nhãn không có trong artifact) | |
| 244 | `pages/collection/ViewCollectedDataPage.tsx:185` | Icon | List | Cần PM quy định (nhãn không có trong artifact) | |

### Xử Lý & Chuẩn Hóa Dữ Liệu — Bước Xử lý nguồn của wizard hợp nhất

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 245 | `pages/processing/merge/MergeSourceRules.tsx:142` | Chữ | ( ) | Cần PM quy định (nhãn không có trong artifact) | |

### Xử Lý & Chuẩn Hóa Dữ Liệu — Chi tiết cơ sở dữ liệu đích

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 246 | `pages/processing/TargetDatabaseDetailPage.tsx:265` | Icon | Quay lại | Cần PM quy định (nhãn không có trong artifact) | |
| 247 | `pages/processing/TargetDatabaseDetailPage.tsx:349` | Chữ | cột | Cần PM quy định (nhãn không có trong artifact) | |
| 248 | `pages/processing/TargetDatabaseDetailPage.tsx:453` | Icon | Hủy | Cần PM quy định (nhãn không có trong artifact) | |
| 249 | `pages/processing/TargetDatabaseDetailPage.tsx:490` | Chữ | Đổi tên bảng | Cần PM quy định (nhãn không có trong artifact) | |
| 250 | `pages/processing/TargetDatabaseDetailPage.tsx:509` | Chữ | Cấu trúc bảng | Cần PM quy định (nhãn không có trong artifact) | |
| 251 | `pages/processing/TargetDatabaseDetailPage.tsx:515` | Chữ | Dữ liệu bảng | Cần PM quy định (nhãn không có trong artifact) | |
| 252 | `pages/processing/TargetDatabaseDetailPage.tsx:630` | Chữ | Ẩn/Hiện cột | Cần PM quy định (nhãn không có trong artifact) | |
| 253 | `pages/processing/TargetDatabaseDetailPage.tsx:897` | Icon | ArrowUp | Icon nhóm Khác #475569 | |

### Xử Lý & Chuẩn Hóa Dữ Liệu — Chi tiết cấu hình hợp nhất

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 254 | `pages/processing/merge/DataMergeDetail.tsx:86` | Icon | Quay lại danh sách | Cần PM quy định (nhãn không có trong artifact) | |
| 255 | `pages/processing/merge/DataMergeDetail.tsx:123` | Chữ | Tổng quan | Cần PM quy định (nhãn không có trong artifact) | |
| 256 | `pages/processing/merge/DataMergeDetail.tsx:124` | Chữ | Xử lý nguồn | Xanh đặc (P) — tác vụ chính G19 | |
| 257 | `pages/processing/merge/DataMergeDetail.tsx:125` | Chữ | Ánh xạ | Cần PM quy định (nhãn không có trong artifact) | |
| 258 | `pages/processing/merge/DataMergeDetail.tsx:126` | Chữ | Dữ liệu đích | Cần PM quy định (nhãn không có trong artifact) | |

### Xử Lý & Chuẩn Hóa Dữ Liệu — Modal Mapping dữ liệu

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 259 | `pages/processing/DataMappingModal.tsx:261` | Chữ | Gộp / Tách cột | Cần PM quy định (nhãn không có trong artifact) | |
| 260 | `pages/processing/DataMappingModal.tsx:401` | Chữ | - trường | Cần PM quy định (nhãn không có trong artifact) | |

### Xử Lý & Chuẩn Hóa Dữ Liệu — Modal chi tiết CSDL đích

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 261 | `pages/processing/TargetDatabaseDetailModal.tsx:107` | Icon | Table | Cần PM quy định (nhãn không có trong artifact) | |

### Xử Lý & Chuẩn Hóa Dữ Liệu — Modal cấu hình CSDL đích

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 262 | `pages/processing/TargetDatabaseConfigModal.tsx:58` | Chữ | Tải CSDL đích | Cần PM quy định (nhãn không có trong artifact) | |

### Xử Lý & Chuẩn Hóa Dữ Liệu — Thiết lập quy tắc xử lý

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 263 | `pages/processing/ProcessingRuleSetupPage.tsx:640` | Chữ | Quản lý quy tắc | Cần PM quy định (nhãn không có trong artifact) | |
| 264 | `pages/processing/ProcessingRuleSetupPage.tsx:647` | Chữ | Phân loại dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 265 | `pages/processing/ProcessingRuleSetupPage.tsx:670` | Chữ | Danh sách lỗi | Cần PM quy định (nhãn không có trong artifact) | |

### Xử Lý & Chuẩn Hóa Dữ Liệu — Wizard thêm mới / chỉnh sửa cấu hình hợp nhất

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 266 | `pages/processing/merge/DataMergeWizard.tsx:698` | Chữ | Bước | Cần PM quy định (nhãn không có trong artifact) | |
| 267 | `pages/processing/merge/DataMergeWizard.tsx:870` | Chữ | Gợi ý điều kiện | Cần PM quy định (nhãn không có trong artifact) | |
| 268 | `pages/processing/merge/DataMergeWizard.tsx:1027` | Chữ | Tự khớp theo tên | Cần PM quy định (nhãn không có trong artifact) | |

### Xử Lý & Chuẩn Hóa Dữ Liệu — Xem dữ liệu đã xử lý

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 269 | `pages/processing/ProcessedDataPage.tsx:136` | Chữ | Nhập | Viền xanh (O) — cùng nhóm Tải lên (G16) | |

### Xử Lý & Chuẩn Hóa Dữ Liệu — Xử lý chung (template)

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 270 | `pages/processing/GenericProcessingPage.tsx:38` | Icon | ChevronUp | Icon nhóm Khác #475569 | |
| 271 | `pages/processing/GenericProcessingPage.tsx:484` | Icon | Hoàn thành cấu hình | Cần PM quy định (nhãn không có trong artifact) | |
| 272 | `pages/processing/GenericProcessingPage.tsx:492` | Icon | Play | Cần PM quy định (nhãn không có trong artifact) | |
| 273 | `pages/processing/GenericProcessingPage.tsx:516` | Icon | Thêm lịch biểu | Cần PM quy định (nhãn không có trong artifact) | |
| 274 | `pages/processing/GenericProcessingPage.tsx:571` | Chữ | CSDL đích &amp; Ánh xạ | Cần PM quy định (nhãn không có trong artifact) | |
| 275 | `pages/processing/GenericProcessingPage.tsx:583` | Chữ | Làm sạch (4) | Cần PM quy định (nhãn không có trong artifact) | |
| 276 | `pages/processing/GenericProcessingPage.tsx:593` | Chữ | Chuẩn hóa (3) | Cần PM quy định (nhãn không có trong artifact) | |
| 277 | `pages/processing/GenericProcessingPage.tsx:605` | Chữ | Biến đổi (3) | Cần PM quy định (nhãn không có trong artifact) | |
| 278 | `pages/processing/GenericProcessingPage.tsx:616` | Chữ | Phân loại dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 279 | `pages/processing/GenericProcessingPage.tsx:636` | Chữ | Dữ liệu sau xử lý | Cần PM quy định (nhãn không có trong artifact) | |

### admin — (chưa có trong stauts) AdminFunctionsList

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 280 | `admin/AdminFunctionsList.tsx:228` | Chữ | Mở rộng tất cả | Cần PM quy định (nhãn không có trong artifact) | |
| 281 | `admin/AdminFunctionsList.tsx:234` | Chữ | Thu gọn tất cả | Cần PM quy định (nhãn không có trong artifact) | |
| 282 | `admin/AdminFunctionsList.tsx:262` | Chữ | . chức năng | Cần PM quy định (nhãn không có trong artifact) | |

### admin — (chưa có trong stauts) SystemNotificationManagementPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 283 | `pages/admin/SystemNotificationManagementPage.tsx:553` | Chữ | Ngày cập nhật | Cần PM quy định (nhãn không có trong artifact) | |

### category — (chưa có trong stauts) CategorySystemExploitationTable

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 284 | `pages/category/reports/CategorySystemExploitationTable.tsx:135` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### collection — (chưa có trong stauts) AddDataCollectionForm

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 285 | `collection/AddDataCollectionForm.tsx:98` | Icon | Hành động | Cần PM quy định (nhãn không có trong artifact) | |
| 286 | `collection/AddDataCollectionForm.tsx:594` | Chữ | Tải file mẫu (.xlsx) | Cần PM quy định (nhãn không có trong artifact) | |

### collection — (chưa có trong stauts) AddDataCollectionModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 287 | `collection/AddDataCollectionModal.tsx:48` | Chữ | Ghi nhận | Cần PM quy định (nhãn không có trong artifact) | |

### collection — (chưa có trong stauts) AddDataSourceForm

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 288 | `collection/AddDataSourceForm.tsx:74` | Icon | Hành động | Cần PM quy định (nhãn không có trong artifact) | |

### collection — (chưa có trong stauts) CategoryManagementDetail

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 289 | `collection/CategoryManagementDetail.tsx:88` | Chữ | Metadata | Cần PM quy định (nhãn không có trong artifact) | |
| 290 | `collection/CategoryManagementDetail.tsx:99` | Chữ | Danh sách dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 291 | `collection/CategoryManagementDetail.tsx:226` | Chữ | Nhập | Viền xanh (O) — cùng nhóm Tải lên (G16) | |

### collection — (chưa có trong stauts) CollectionDashboard

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 292 | `collection/CollectionDashboard.tsx:579` | Icon | ChevronLeft | Icon nhóm Khác #475569 | |
| 293 | `collection/CollectionDashboard.tsx:586` | Icon | ChevronRight | Icon nhóm Khác #475569 | |

### collection — (chưa có trong stauts) ConnectionConfig

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 294 | `collection/ConnectionConfig.tsx:93` | Icon | Hành động | Cần PM quy định (nhãn không có trong artifact) | |

### collection — (chưa có trong stauts) ConnectionManagementPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 295 | `pages/collection/ConnectionManagementPage.tsx:59` | Chữ | Quản lý đơn vị | Cần PM quy định (nhãn không có trong artifact) | |
| 296 | `pages/collection/ConnectionManagementPage.tsx:63` | Chữ | Hệ thống nguồn | Cần PM quy định (nhãn không có trong artifact) | |
| 297 | `pages/collection/ConnectionManagementPage.tsx:67` | Chữ | Trạm kết nối | Cần PM quy định (nhãn không có trong artifact) | |

### collection — (chưa có trong stauts) DataCollectionList

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 298 | `collection/DataCollectionList.tsx:364` | Chữ | Import Excel | Viền xanh (O) — cùng nhóm Tải lên (G16) | |

### collection — (chưa có trong stauts) DataFieldClassification

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 299 | `collection/DataFieldClassification.tsx:139` | Chữ | Dữ liệu Làm sạch | Cần PM quy định (nhãn không có trong artifact) | |
| 300 | `collection/DataFieldClassification.tsx:154` | Chữ | Dữ liệu Chuẩn hóa | Cần PM quy định (nhãn không có trong artifact) | |
| 301 | `collection/DataFieldClassification.tsx:169` | Chữ | Dữ liệu Biến đổi | Cần PM quy định (nhãn không có trong artifact) | |

### collection — (chưa có trong stauts) DataManagementDetail

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 302 | `collection/DataManagementDetail.tsx:145` | Chữ | Danh sách dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 303 | `collection/DataManagementDetail.tsx:207` | Chữ | Nhập | Viền xanh (O) — cùng nhóm Tải lên (G16) | |
| 304 | `collection/DataManagementDetail.tsx:389` | Icon | Kiểm tra | Cần PM quy định (nhãn không có trong artifact) | |
| 305 | `collection/DataManagementDetail.tsx:437` | Icon | Kiểm tra | Cần PM quy định (nhãn không có trong artifact) | |
| 306 | `collection/DataManagementDetail.tsx:486` | Icon | Kiểm tra | Cần PM quy định (nhãn không có trong artifact) | |

### collection — (chưa có trong stauts) DataValidationPanel

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 307 | `collection/DataValidationPanel.tsx:160` | Chữ | Kết quả kiểm tra | Cần PM quy định (nhãn không có trong artifact) | |
| 308 | `collection/DataValidationPanel.tsx:170` | Chữ | Quy tắc kiểm tra | Cần PM quy định (nhãn không có trong artifact) | |
| 309 | `collection/DataValidationPanel.tsx:328` | Icon | Hành động | Cần PM quy định (nhãn không có trong artifact) | |
| 310 | `collection/DataValidationPanel.tsx:397` | Chữ | Lu cấu hình | Cần PM quy định (nhãn không có trong artifact) | |
| 311 | `collection/DataValidationPanel.tsx:400` | Chữ | Khôi phục mặc định | Viền xám (N) — chưa có trong artifact | |

### collection — (chưa có trong stauts) EditDataCollectionForm

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 312 | `collection/EditDataCollectionForm.tsx:47` | Icon | Hành động | Cần PM quy định (nhãn không có trong artifact) | |

### collection — (chưa có trong stauts) NotificationManagement

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 313 | `collection/NotificationManagement.tsx:164` | Chữ | Download | Cần PM quy định (nhãn không có trong artifact) | |

### collection — (chưa có trong stauts) OverviewCombined

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 314 | `collection/OverviewCombined.tsx:406` | Icon | Bắt đầu | Xanh đặc (P) — tác vụ chính G19 | |

### collection — (chưa có trong stauts) SendDataForm

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 315 | `collection/SendDataForm.tsx:68` | Chữ | API REST Gửi qua API endpoint | Cần PM quy định (nhãn không có trong artifact) | |
| 316 | `collection/SendDataForm.tsx:94` | Chữ | SFTP Truyền qua SFTP server | Cần PM quy định (nhãn không có trong artifact) | |
| 317 | `collection/SendDataForm.tsx:214` | Chữ | Tải template mẫu | Cần PM quy định (nhãn không có trong artifact) | |
| 318 | `collection/SendDataForm.tsx:451` | Chữ | Báo cáo lỗi | Cần PM quy định (nhãn không có trong artifact) | |

### collection — (chưa có trong stauts) ServiceModals

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 319 | `pages/collection/ServiceModals.tsx:74` | Chữ | Đã hiểu & Đóng | Cần PM quy định (nhãn không có trong artifact) | |
| 320 | `pages/collection/ServiceModals.tsx:120` | Chữ | Đã hiểu & Đóng | Cần PM quy định (nhãn không có trong artifact) | |

### collection — (chưa có trong stauts) ValidationDetailsModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 321 | `collection/ValidationDetailsModal.tsx:162` | Icon | ChevronLeft | Icon nhóm Khác #475569 | |
| 322 | `collection/ValidationDetailsModal.tsx:172` | Icon | ChevronRight | Icon nhóm Khác #475569 | |

### collection — (chưa có trong stauts) ViewDataCollectionDetail

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 323 | `collection/ViewDataCollectionDetail.tsx:60` | Icon | Hành động | Cần PM quy định (nhãn không có trong artifact) | |

### collection — (chưa có trong stauts) ViewDataRecordsList

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 324 | `collection/ViewDataRecordsList.tsx:88` | Icon | Hành động | Cần PM quy định (nhãn không có trong artifact) | |

### collection — (chưa có trong stauts) collectionUi

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 325 | `pages/collection/collectionUi.tsx:317` | Icon | Calendar | Cần PM quy định (nhãn không có trong artifact) | |
| 326 | `pages/collection/collectionUi.tsx:534` | Icon | Tùy chọn cột | Cần PM quy định (nhãn không có trong artifact) | |
| 327 | `pages/collection/collectionUi.tsx:548` | Chữ | Chọn tất cả | Chữ xanh (T) | |
| 328 | `pages/collection/collectionUi.tsx:570` | Icon | ColCheck | Cần PM quy định (nhãn không có trong artifact) | |
| 329 | `pages/collection/collectionUi.tsx:582` | Icon | Lên | Cần PM quy định (nhãn không có trong artifact) | |
| 330 | `pages/collection/collectionUi.tsx:585` | Icon | Xuống | Cần PM quy định (nhãn không có trong artifact) | |
| 331 | `pages/collection/collectionUi.tsx:594` | Chữ | Khôi phục mặc định | Viền xám (N) — chưa có trong artifact | |

### common — (chưa có trong stauts) APIConnectionFormModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 332 | `common/APIConnectionFormModal.tsx:514` | Chữ | Add Header | Cần PM quy định (nhãn không có trong artifact) | |
| 333 | `common/APIConnectionFormModal.tsx:564` | Chữ | Add Query Param | Cần PM quy định (nhãn không có trong artifact) | |

### common — (chưa có trong stauts) ActionIconButton

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 334 | `common/ActionIconButton.tsx:48` | Icon | Icon | Cần PM quy định (nhãn không có trong artifact) | |

### common — (chưa có trong stauts) AdvancedFilterGroup

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 335 | `common/AdvancedFilterGroup.tsx:20` | Chữ | Gom Nhóm | Cần PM quy định (nhãn không có trong artifact) | |

### common — (chưa có trong stauts) ApprovalModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 336 | `common/ApprovalModal.tsx:258` | Chữ | Thông tin chi tiết | Cần PM quy định (nhãn không có trong artifact) | |
| 337 | `common/ApprovalModal.tsx:278` | Chữ | Thông tin liên quan | Cần PM quy định (nhãn không có trong artifact) | |
| 338 | `common/ApprovalModal.tsx:288` | Chữ | Cảnh báo 2 | Cần PM quy định (nhãn không có trong artifact) | |

### common — (chưa có trong stauts) DataDetailModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 339 | `common/DataDetailModal.tsx:227` | Chữ | Nguồn dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 340 | `common/DataDetailModal.tsx:237` | Chữ | Dữ liệu đã gộp | Cần PM quy định (nhãn không có trong artifact) | |
| 341 | `common/DataDetailModal.tsx:279` | Chữ | trường dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |

### common — (chưa có trong stauts) EditDataModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 342 | `common/EditDataModal.tsx:82` | Chữ | Nguồn dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 343 | `common/EditDataModal.tsx:94` | Chữ | Dữ liệu đã gộp | Cần PM quy định (nhãn không có trong artifact) | |

### common — (chưa có trong stauts) GenericDataTable

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 344 | `common/GenericDataTable.tsx:140` | Chữ | Nhập dữ liệu | Viền xanh (O) — cùng nhóm Tải lên (G16) | |
| 345 | `common/GenericDataTable.tsx:238` | Chữ | Đã hiệu chỉnh | Cần PM quy định (nhãn không có trong artifact) | |

### common — (chưa có trong stauts) ImportDataModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 346 | `common/ImportDataModal.tsx:193` | Chữ | Nhập dữ liệu | Viền xanh (O) — cùng nhóm Tải lên (G16) | |

### dashboard — (chưa có trong stauts) DashboardReportPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 347 | `dashboard/DashboardReportPage.tsx:644` | Chữ | API đã cấu hình Xem chi tiết | Cần PM quy định (nhãn không có trong artifact) | |
| 348 | `dashboard/DashboardReportPage.tsx:664` | Chữ | Lượt truy cập API Xem chi tiết | Cần PM quy định (nhãn không có trong artifact) | |
| 349 | `dashboard/DashboardReportPage.tsx:684` | Chữ | Dung lượng chia sẻ Xem chi tiết | Cần PM quy định (nhãn không có trong artifact) | |
| 350 | `dashboard/DashboardReportPage.tsx:704` | Chữ | Số lượng yêu cầu chia sẻ Xem chi tiết | Cần PM quy định (nhãn không có trong artifact) | |
| 351 | `dashboard/DashboardReportPage.tsx:744` | Chữ | API cần theo dõi 8 Xem chi tiết | Cần PM quy định (nhãn không có trong artifact) | |
| 352 | `dashboard/DashboardReportPage.tsx:1251` | Chữ | ✕ | Cần PM quy định (nhãn không có trong artifact) | |
| 353 | `dashboard/DashboardReportPage.tsx:1375` | Icon | ChevronLeft | Icon nhóm Khác #475569 | |
| 354 | `dashboard/DashboardReportPage.tsx:1382` | Icon | ChevronRight | Icon nhóm Khác #475569 | |
| 355 | `dashboard/DashboardReportPage.tsx:1519` | Icon | ChevronLeft | Icon nhóm Khác #475569 | |
| 356 | `dashboard/DashboardReportPage.tsx:1526` | Icon | ChevronRight | Icon nhóm Khác #475569 | |
| 357 | `dashboard/DashboardReportPage.tsx:1598` | Chữ | Lần đồng bộ cuối | Cần PM quy định (nhãn không có trong artifact) | |

### dashboard — (chưa có trong stauts) FilterableChartWrapper

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 358 | `dashboard/FilterableChartWrapper.tsx:89` | Icon | Bộ lọc | Cần PM quy định (nhãn không có trong artifact) | |

### dashboard — (chưa có trong stauts) QuickActions

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 359 | `dashboard/QuickActions.tsx:30` | Icon | Icon | Cần PM quy định (nhãn không có trong artifact) | |

### data-collection — (chưa có trong stauts) DataTableViewer

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 360 | `data-collection/DataTableViewer.tsx:251` | Icon | ChevronLeft | Icon nhóm Khác #475569 | |
| 361 | `data-collection/DataTableViewer.tsx:261` | Icon | ChevronRight | Icon nhóm Khác #475569 | |

### layout — (chưa có trong stauts) Sidebar

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 362 | `layout/Sidebar.tsx:977` | Icon | Level4Icon | Cần PM quy định (nhãn không có trong artifact) | |
| 363 | `layout/Sidebar.tsx:1043` | Icon | FileText | Cần PM quy định (nhãn không có trong artifact) | |

### layout — (chưa có trong stauts) TopBar

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 364 | `layout/TopBar.tsx:191` | Chữ | Đọc tất cả | Cần PM quy định (nhãn không có trong artifact) | |
| 365 | `layout/TopBar.tsx:267` | Chữ | Nguyễn Văn A Quản trị viên | Cần PM quy định (nhãn không có trong artifact) | |
| 366 | `layout/TopBar.tsx:315` | Chữ | Thay hình nền | Cần PM quy định (nhãn không có trong artifact) | |
| 367 | `layout/TopBar.tsx:343` | Chữ | Đăng xuất | Viền xám (N) — chưa có trong artifact | |
| 368 | `layout/TopBar.tsx:425` | Chữ | ☀️ Sáng | Cần PM quy định (nhãn không có trong artifact) | |
| 369 | `layout/TopBar.tsx:428` | Chữ | 🌙 Tối | Cần PM quy định (nhãn không có trong artifact) | |
| 370 | `layout/TopBar.tsx:431` | Chữ | ⚙️ Tự động | Cần PM quy định (nhãn không có trong artifact) | |
| 371 | `layout/TopBar.tsx:761` | Chữ | Đăng xuất | Viền xám (N) — chưa có trong artifact | |
| 372 | `layout/TopBar.tsx:772` | Chữ | Đăng xuất | Viền xám (N) — chưa có trong artifact | |
| 373 | `layout/TopBar.tsx:777` | Chữ | Đăng xuất tất cả thiết bị khác | Viền xám (N) — chưa có trong artifact | |
| 374 | `layout/TopBar.tsx:839` | Chữ | Khôi phục | Viền xám (N) — chưa có trong artifact | |
| 375 | `layout/TopBar.tsx:848` | Chữ | Khôi phục | Viền xám (N) — chưa có trong artifact | |
| 376 | `layout/TopBar.tsx:857` | Chữ | Khôi phục | Viền xám (N) — chưa có trong artifact | |
| 377 | `layout/TopBar.tsx:940` | Chữ | Tối ưu hóa CSDL | Cần PM quy định (nhãn không có trong artifact) | |
| 378 | `layout/TopBar.tsx:943` | Chữ | Dọn dẹp dữ liệu cũ | Cần PM quy định (nhãn không có trong artifact) | |

### masterdata — (chưa có trong stauts) MergeRuleModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 379 | `masterdata/MergeRuleModal.tsx:294` | Chữ | Kiểm thử quy tắc | Cần PM quy định (nhãn không có trong artifact) | |

### masterdata — (chưa có trong stauts) PublishMasterDataModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 380 | `masterdata/PublishMasterDataModal.tsx:441` | Chữ | Copy | Cần PM quy định (nhãn không có trong artifact) | |
| 381 | `masterdata/PublishMasterDataModal.tsx:477` | Chữ | ← Quay lại chỉnh sửa | Cần PM quy định (nhãn không có trong artifact) | |

### masterdata — (chưa có trong stauts) UpdateMasterDataModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 382 | `masterdata/UpdateMasterDataModal.tsx:221` | Chữ | Danh sách bản ghi | Cần PM quy định (nhãn không có trong artifact) | |
| 383 | `masterdata/UpdateMasterDataModal.tsx:231` | Chữ | Phát hiện trùng lặp ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 384 | `masterdata/UpdateMasterDataModal.tsx:242` | Chữ | Rà soát thay đổi | Cần PM quy định (nhãn không có trong artifact) | |
| 385 | `masterdata/UpdateMasterDataModal.tsx:415` | Chữ | Hợp nhất bản ghi | Cần PM quy định (nhãn không có trong artifact) | |
| 386 | `masterdata/UpdateMasterDataModal.tsx:418` | Chữ | Đánh dấu "Không trùng" | Viền xám (N) — chưa có trong artifact | |

### modals — (chưa có trong stauts) APIAccessControlModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 387 | `modals/APIAccessControlModal.tsx:127` | Chữ | Cấp quyền truy cập mới | Cần PM quy định (nhãn không có trong artifact) | |
| 388 | `modals/APIAccessControlModal.tsx:207` | Chữ | Cấp quyền | Cần PM quy định (nhãn không có trong artifact) | |

### modals — (chưa có trong stauts) APIConfigModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 389 | `modals/APIConfigModal.tsx:93` | Chữ | Bảo mật | Cần PM quy định (nhãn không có trong artifact) | |
| 390 | `modals/APIConfigModal.tsx:104` | Chữ | Rate Limiting | Cần PM quy định (nhãn không có trong artifact) | |
| 391 | `modals/APIConfigModal.tsx:115` | Chữ | Thông báo | Cần PM quy định (nhãn không có trong artifact) | |
| 392 | `modals/APIConfigModal.tsx:126` | Chữ | Endpoint | Cần PM quy định (nhãn không có trong artifact) | |
| 393 | `modals/APIConfigModal.tsx:209` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### modals — (chưa có trong stauts) APIDocumentationModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 394 | `modals/APIDocumentationModal.tsx:104` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |
| 395 | `modals/APIDocumentationModal.tsx:209` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |
| 396 | `modals/APIDocumentationModal.tsx:238` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### modals — (chưa có trong stauts) AddServiceModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 397 | `modals/AddServiceModal.tsx:399` | Chữ | bảng | Cần PM quy định (nhãn không có trong artifact) | |
| 398 | `modals/AddServiceModal.tsx:432` | Chữ | cột • bản ghi | Cần PM quy định (nhãn không có trong artifact) | |
| 399 | `modals/AddServiceModal.tsx:471` | Chữ | Chọn tất cả | Chữ xanh (T) | |
| 400 | `modals/AddServiceModal.tsx:479` | Chữ | Bỏ chọn tất cả | Chữ xanh (T) | |

### modals — (chưa có trong stauts) ChangeBackgroundModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 401 | `modals/ChangeBackgroundModal.tsx:40` | Chữ | Click để chọn | Cần PM quy định (nhãn không có trong artifact) | |

### modals — (chưa có trong stauts) DataRequestModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 402 | `modals/DataRequestModal.tsx:510` | Chữ | bảng | Cần PM quy định (nhãn không có trong artifact) | |
| 403 | `modals/DataRequestModal.tsx:543` | Chữ | cột • bản ghi | Cần PM quy định (nhãn không có trong artifact) | |
| 404 | `modals/DataRequestModal.tsx:582` | Chữ | Chọn tất cả | Chữ xanh (T) | |
| 405 | `modals/DataRequestModal.tsx:590` | Chữ | Bỏ chọn tất cả | Chữ xanh (T) | |

### modals — (chưa có trong stauts) EditServiceModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 406 | `modals/EditServiceModal.tsx:236` | Chữ | Nội bộ | Cần PM quy định (nhãn không có trong artifact) | |
| 407 | `modals/EditServiceModal.tsx:248` | Chữ | Hạn chế | Cần PM quy định (nhãn không có trong artifact) | |

### modals — (chưa có trong stauts) LogoutModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 408 | `modals/LogoutModal.tsx:38` | Chữ | Đăng xuất | Viền xám (N) — chưa có trong artifact | |

### modals — (chưa có trong stauts) ProcessRequestModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 409 | `modals/ProcessRequestModal.tsx:301` | Chữ | Bắt đầu xử lý | Xanh đặc (P) — tác vụ chính G19 | |

### modals — (chưa có trong stauts) ReportModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 410 | `modals/ReportModal.tsx:64` | Icon | Icon | Cần PM quy định (nhãn không có trong artifact) | |

### modals — (chưa có trong stauts) RequestDetailModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 411 | `modals/RequestDetailModal.tsx:429` | Chữ | Bắt đầu xử lý | Xanh đặc (P) — tác vụ chính G19 | |
| 412 | `modals/RequestDetailModal.tsx:442` | Chữ | Tải xuống | Thanh công cụ: viền xám (N) · file đính kèm: chữ xanh (T) | |

### modals — (chưa có trong stauts) SendNotificationModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 413 | `modals/SendNotificationModal.tsx:58` | Chữ | Thông báo điện tử Gửi qua email | Cần PM quy định (nhãn không có trong artifact) | |
| 414 | `modals/SendNotificationModal.tsx:86` | Chữ | Thông báo giấy In và gửi văn bản | Cần PM quy định (nhãn không có trong artifact) | |
| 415 | `modals/SendNotificationModal.tsx:316` | Icon | Bell | Cần PM quy định (nhãn không có trong artifact) | |

### modals — (chưa có trong stauts) ServiceDetailModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 416 | `modals/ServiceDetailModal.tsx:237` | Chữ | Đình chỉ dịch vụ | Đỏ đặc (E) — cùng nhóm Ngừng / Dừng | |

### new-category — (chưa có trong stauts) NewCategorySetupPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 417 | `pages/new-category/NewCategorySetupPage.tsx:287` | Chữ | Thiết lập | Cần PM quy định (nhãn không có trong artifact) | |
| 418 | `pages/new-category/NewCategorySetupPage.tsx:317` | Chữ | Báo cáo và tìm kiếm | Cần PM quy định (nhãn không có trong artifact) | |
| 419 | `pages/new-category/NewCategorySetupPage.tsx:327` | Chữ | Thu thập số liệu thống kê | Cần PM quy định (nhãn không có trong artifact) | |
| 420 | `pages/new-category/NewCategorySetupPage.tsx:358` | Chữ | Tổng danh mục | Cần PM quy định (nhãn không có trong artifact) | |
| 421 | `pages/new-category/NewCategorySetupPage.tsx:373` | Chữ | Đang hoạt động | Cần PM quy định (nhãn không có trong artifact) | |
| 422 | `pages/new-category/NewCategorySetupPage.tsx:388` | Chữ | Danh mục chuẩn | Cần PM quy định (nhãn không có trong artifact) | |
| 423 | `pages/new-category/NewCategorySetupPage.tsx:403` | Chữ | Danh mục tham chiếu | Cần PM quy định (nhãn không có trong artifact) | |
| 424 | `pages/new-category/NewCategorySetupPage.tsx:553` | Chữ | Chờ duyệt | Cần PM quy định (nhãn không có trong artifact) | |
| 425 | `pages/new-category/NewCategorySetupPage.tsx:568` | Chữ | Đã duyệt | Cần PM quy định (nhãn không có trong artifact) | |
| 426 | `pages/new-category/NewCategorySetupPage.tsx:720` | Chữ | Tổng đã công khai | Cần PM quy định (nhãn không có trong artifact) | |
| 427 | `pages/new-category/NewCategorySetupPage.tsx:735` | Chữ | Đang công khai | Cần PM quy định (nhãn không có trong artifact) | |

### notifications — (chưa có trong stauts) NotificationAPICollectError

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 428 | `notifications/NotificationAPICollectError.tsx:434` | Chữ | Retry ngay | Viền xanh (O) — tác vụ phụ G19 | |

### notifications — (chưa có trong stauts) NotificationApproval

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 429 | `notifications/NotificationApproval.tsx:198` | Chữ | Đã duyệt | Cần PM quy định (nhãn không có trong artifact) | |

### notifications — (chưa có trong stauts) NotificationSystemError

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 430 | `notifications/NotificationSystemError.tsx:330` | Icon | Đánh dấu đã khắc phục | Viền xám (N) — chưa có trong artifact | |
| 431 | `notifications/NotificationSystemError.tsx:496` | Chữ | Đánh dấu đã khắc phục | Viền xám (N) — chưa có trong artifact | |

### pages — (chưa có trong stauts) CategoryManagementPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 432 | `pages/CategoryManagementPage.tsx:551` | Chữ | Thiết lập danh mục | Cần PM quy định (nhãn không có trong artifact) | |
| 433 | `pages/CategoryManagementPage.tsx:576` | Chữ | Công bố danh mục | Cần PM quy định (nhãn không có trong artifact) | |
| 434 | `pages/CategoryManagementPage.tsx:586` | Chữ | Báo cáo & Tìm kiếm | Cần PM quy định (nhãn không có trong artifact) | |
| 435 | `pages/CategoryManagementPage.tsx:920` | Chữ | Công bố danh mục | Cần PM quy định (nhãn không có trong artifact) | |
| 436 | `pages/CategoryManagementPage.tsx:975` | Chữ | Tổng danh mục | Cần PM quy định (nhãn không có trong artifact) | |
| 437 | `pages/CategoryManagementPage.tsx:984` | Chữ | Đã phê duyệt | Cần PM quy định (nhãn không có trong artifact) | |
| 438 | `pages/CategoryManagementPage.tsx:993` | Chữ | Chờ phê duyệt | Cần PM quy định (nhãn không có trong artifact) | |
| 439 | `pages/CategoryManagementPage.tsx:1002` | Chữ | Nháp | Cần PM quy định (nhãn không có trong artifact) | |
| 440 | `pages/CategoryManagementPage.tsx:1020` | Chữ | Đã công bố | Cần PM quy định (nhãn không có trong artifact) | |
| 441 | `pages/CategoryManagementPage.tsx:1125` | Icon | Đề xuất công bố | Cần PM quy định (nhãn không có trong artifact) | |

### pages — (chưa có trong stauts) DataCollectionFilesPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 442 | `pages/DataCollectionFilesPage.tsx:18` | Chữ | Tải file lên | Cần PM quy định (nhãn không có trong artifact) | |
| 443 | `pages/DataCollectionFilesPage.tsx:77` | Chữ | Tất cả | Cần PM quy định (nhãn không có trong artifact) | |
| 444 | `pages/DataCollectionFilesPage.tsx:87` | Chữ | Đã tiếp nhận | Cần PM quy định (nhãn không có trong artifact) | |
| 445 | `pages/DataCollectionFilesPage.tsx:97` | Chữ | Đang xử lý | Cần PM quy định (nhãn không có trong artifact) | |

### pages — (chưa có trong stauts) DataCollectionPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 446 | `pages/DataCollectionPage.tsx:33` | Chữ | Tổng quan | Cần PM quy định (nhãn không có trong artifact) | |
| 447 | `pages/DataCollectionPage.tsx:43` | Chữ | Danh sách thu thập | Cần PM quy định (nhãn không có trong artifact) | |
| 448 | `pages/DataCollectionPage.tsx:53` | Chữ | Nhận dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 449 | `pages/DataCollectionPage.tsx:73` | Chữ | Nhật ký | Cần PM quy định (nhãn không có trong artifact) | |

### pages — (chưa có trong stauts) DataCoordinationPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 450 | `pages/DataCoordinationPage.tsx:415` | Chữ | Thiết lập dịch vụ | Cần PM quy định (nhãn không có trong artifact) | |
| 451 | `pages/DataCoordinationPage.tsx:425` | Chữ | Quản lý API | Cần PM quy định (nhãn không có trong artifact) | |
| 452 | `pages/DataCoordinationPage.tsx:450` | Chữ | Giám sát | Cần PM quy định (nhãn không có trong artifact) | |
| 453 | `pages/DataCoordinationPage.tsx:460` | Chữ | Danh mục dịch vụ | Cần PM quy định (nhãn không có trong artifact) | |
| 454 | `pages/DataCoordinationPage.tsx:476` | Chữ | Đăng ký dịch vụ mới | Cần PM quy định (nhãn không có trong artifact) | |
| 455 | `pages/DataCoordinationPage.tsx:486` | Chữ | Tổng dịch vụ | Cần PM quy định (nhãn không có trong artifact) | |
| 456 | `pages/DataCoordinationPage.tsx:498` | Chữ | Đang hoạt động | Cần PM quy định (nhãn không có trong artifact) | |
| 457 | `pages/DataCoordinationPage.tsx:510` | Chữ | Chờ phê duyệt | Cần PM quy định (nhãn không có trong artifact) | |
| 458 | `pages/DataCoordinationPage.tsx:608` | Chữ | Chi tiết | Cần PM quy định (nhãn không có trong artifact) | |
| 459 | `pages/DataCoordinationPage.tsx:741` | Icon | BookOpen | Cần PM quy định (nhãn không có trong artifact) | |
| 460 | `pages/DataCoordinationPage.tsx:750` | Icon | BarChart3 | Cần PM quy định (nhãn không có trong artifact) | |
| 461 | `pages/DataCoordinationPage.tsx:899` | Chữ | Bắt ầu xử lý | Cần PM quy định (nhãn không có trong artifact) | |
| 462 | `pages/DataCoordinationPage.tsx:916` | Chữ | Tải xuống | Thanh công cụ: viền xám (N) · file đính kèm: chữ xanh (T) | |
| 463 | `pages/DataCoordinationPage.tsx:921` | Chữ | Chi tiết | Cần PM quy định (nhãn không có trong artifact) | |
| 464 | `pages/DataCoordinationPage.tsx:1189` | Chữ | dịch vụ | Cần PM quy định (nhãn không có trong artifact) | |

### pages — (chưa có trong stauts) MasterDataPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 465 | `pages/MasterDataPage.tsx:455` | Chữ | Thiết lập | Cần PM quy định (nhãn không có trong artifact) | |
| 466 | `pages/MasterDataPage.tsx:465` | Chữ | Quản lý dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 467 | `pages/MasterDataPage.tsx:515` | Chữ | Tra cứu | Cần PM quy định (nhãn không có trong artifact) | |
| 468 | `pages/MasterDataPage.tsx:525` | Chữ | Báo cáo | Cần PM quy định (nhãn không có trong artifact) | |
| 469 | `pages/MasterDataPage.tsx:542` | Chữ | Thiết lập dữ liệu chủ | Cần PM quy định (nhãn không có trong artifact) | |
| 470 | `pages/MasterDataPage.tsx:549` | Chữ | Quản lý thuộc tính | Cần PM quy định (nhãn không có trong artifact) | |
| 471 | `pages/MasterDataPage.tsx:556` | Chữ | Quy tắc hợp nhất | Cần PM quy định (nhãn không có trong artifact) | |
| 472 | `pages/MasterDataPage.tsx:563` | Chữ | Quan hệ thực thể | Cần PM quy định (nhãn không có trong artifact) | |
| 473 | `pages/MasterDataPage.tsx:570` | Chữ | Định danh duy nhất | Cần PM quy định (nhãn không có trong artifact) | |
| 474 | `pages/MasterDataPage.tsx:793` | Chữ | Quản lý phiên bản | Cần PM quy định (nhãn không có trong artifact) | |
| 475 | `pages/MasterDataPage.tsx:828` | Chữ | Khôi phục | Viền xám (N) — chưa có trong artifact | |
| 476 | `pages/MasterDataPage.tsx:1218` | Chữ | Tra cứu | Cần PM quy định (nhãn không có trong artifact) | |

### pages — (chưa có trong stauts) NotificationPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 477 | `pages/NotificationPage.tsx:174` | Chữ | Đánh dấu tất cả đã đọc | Viền xám (N) — chưa có trong artifact | |

### pages — (chưa có trong stauts) OpenDataCategoryPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 478 | `pages/OpenDataCategoryPage.tsx:465` | Chữ | Thiết lập danh mục | Cần PM quy định (nhãn không có trong artifact) | |
| 479 | `pages/OpenDataCategoryPage.tsx:490` | Chữ | Công bố dữ liệu mở | Cần PM quy định (nhãn không có trong artifact) | |
| 480 | `pages/OpenDataCategoryPage.tsx:500` | Chữ | Báo cáo & Tìm kiếm | Cần PM quy định (nhãn không có trong artifact) | |
| 481 | `pages/OpenDataCategoryPage.tsx:510` | Chữ | Thu thập số liệu thống kê | Cần PM quy định (nhãn không có trong artifact) | |
| 482 | `pages/OpenDataCategoryPage.tsx:819` | Chữ | Đề xuất công bố | Cần PM quy định (nhãn không có trong artifact) | |
| 483 | `pages/OpenDataCategoryPage.tsx:827` | Chữ | Công bố dữ liệu mở | Cần PM quy định (nhãn không có trong artifact) | |
| 484 | `pages/OpenDataCategoryPage.tsx:847` | Chữ | Tổng số danh mục | Cần PM quy định (nhãn không có trong artifact) | |
| 485 | `pages/OpenDataCategoryPage.tsx:860` | Chữ | Đã phê duyệt | Cần PM quy định (nhãn không có trong artifact) | |
| 486 | `pages/OpenDataCategoryPage.tsx:873` | Chữ | Chờ phê duyệt | Cần PM quy định (nhãn không có trong artifact) | |
| 487 | `pages/OpenDataCategoryPage.tsx:886` | Chữ | Đã công bố lượt tải | Cần PM quy định (nhãn không có trong artifact) | |
| 488 | `pages/OpenDataCategoryPage.tsx:1427` | Chữ | Công bố | Cần PM quy định (nhãn không có trong artifact) | |

### pages — (chưa có trong stauts) QualityControlPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 489 | `pages/QualityControlPage.tsx:29` | Chữ | Thông báo | Cần PM quy định (nhãn không có trong artifact) | |
| 490 | `pages/QualityControlPage.tsx:40` | Chữ | Phản hồi | Cần PM quy định (nhãn không có trong artifact) | |

### pages — (chưa có trong stauts) ScreenFlowDiagram

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 491 | `pages/ScreenFlowDiagram.tsx:306` | Icon | Thu nhỏ | Cần PM quy định (nhãn không có trong artifact) | |
| 492 | `pages/ScreenFlowDiagram.tsx:316` | Icon | Phóng to | Cần PM quy định (nhãn không có trong artifact) | |
| 493 | `pages/ScreenFlowDiagram.tsx:323` | Icon | Kích thước gốc | Cần PM quy định (nhãn không có trong artifact) | |

### pages — (chưa có trong stauts) SystemAdminPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 494 | `pages/SystemAdminPage.tsx:66` | Chữ | Người dùng | Cần PM quy định (nhãn không có trong artifact) | |
| 495 | `pages/SystemAdminPage.tsx:76` | Chữ | Vai trò | Cần PM quy định (nhãn không có trong artifact) | |
| 496 | `pages/SystemAdminPage.tsx:86` | Chữ | Nhóm người dùng | Cần PM quy định (nhãn không có trong artifact) | |
| 497 | `pages/SystemAdminPage.tsx:96` | Chữ | Danh sách chức năng | Cần PM quy định (nhãn không có trong artifact) | |

### pages — (chưa có trong stauts) UserGuidePage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 498 | `pages/UserGuidePage.tsx:358` | Icon | Icon | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) APIConnectionForm

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 499 | `processing/APIConnectionForm.tsx:375` | Chữ | Add Header | Cần PM quy định (nhãn không có trong artifact) | |
| 500 | `processing/APIConnectionForm.tsx:421` | Chữ | Add Query Param | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) BeforeAfterComparison

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 501 | `processing/BeforeAfterComparison.tsx:296` | Chữ | Chỉ hiện thay đổi | Cần PM quy định (nhãn không có trong artifact) | |
| 502 | `processing/BeforeAfterComparison.tsx:391` | Chữ | Chi tiết | Cần PM quy định (nhãn không có trong artifact) | |
| 503 | `processing/BeforeAfterComparison.tsx:583` | Chữ | Tải so sánh | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) DataProcessingManager

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 504 | `processing/DataProcessingManager.tsx:279` | Chữ | Đã hoàn thành bản ghi thành công | Cần PM quy định (nhãn không có trong artifact) | |
| 505 | `processing/DataProcessingManager.tsx:298` | Chữ | Đang chạy / bản ghi | Cần PM quy định (nhãn không có trong artifact) | |
| 506 | `processing/DataProcessingManager.tsx:317` | Chữ | Lỗi xử lý Cần xem xét và xử lý | Cần PM quy định (nhãn không có trong artifact) | |
| 507 | `processing/DataProcessingManager.tsx:466` | Chữ | quy tắc | Cần PM quy định (nhãn không có trong artifact) | |
| 508 | `processing/DataProcessingManager.tsx:477` | Chữ | Phân loại | Cần PM quy định (nhãn không có trong artifact) | |
| 509 | `processing/DataProcessingManager.tsx:517` | Icon | Đối soát dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) DataProcessingStatus

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 510 | `processing/DataProcessingStatus.tsx:226` | Chữ | Đã hoàn thành bản ghi thành công | Cần PM quy định (nhãn không có trong artifact) | |
| 511 | `processing/DataProcessingStatus.tsx:248` | Chữ | Đang chạy / bản ghi | Cần PM quy định (nhãn không có trong artifact) | |
| 512 | `processing/DataProcessingStatus.tsx:270` | Chữ | Lỗi xử lý Cần xem xét và xử lý | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) DataProcessingTemplate

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 513 | `processing/DataProcessingTemplate.tsx:39` | Chữ | Danh sách dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 514 | `processing/DataProcessingTemplate.tsx:61` | Chữ | Danh sách dữ liệu cảnh báo | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) DataProcessingWorkflow

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 515 | `processing/DataProcessingWorkflow.tsx:112` | Icon | Icon | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) DataSourceTypeSelector

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 516 | `processing/DataSourceTypeSelector.tsx:356` | Icon | Hành động | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) DataViewer

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 517 | `processing/DataViewer.tsx:244` | Chữ | Tất cả ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 518 | `processing/DataViewer.tsx:254` | Chữ | Dữ liệu lỗi ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 519 | `processing/DataViewer.tsx:264` | Chữ | Dữ liệu cảnh báo ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 520 | `processing/DataViewer.tsx:295` | Chữ | Xử lý dữ liệu | Xanh đặc (P) — tác vụ chính G19 | |
| 521 | `processing/DataViewer.tsx:302` | Chữ | Chọn cột hiển thị | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) DetailedLogs

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 522 | `processing/DetailedLogs.tsx:225` | Chữ | Tất cả ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 523 | `processing/DetailedLogs.tsx:235` | Chữ | Thành công ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 524 | `processing/DetailedLogs.tsx:245` | Chữ | Lỗi ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 525 | `processing/DetailedLogs.tsx:255` | Chữ | Cảnh báo ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 526 | `processing/DetailedLogs.tsx:265` | Chữ | Thông tin ( ) | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) EditRecordModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 527 | `processing/EditRecordModal.tsx:156` | Chữ | Khôi phục gốc | Viền xám (N) — chưa có trong artifact | |

### processing — (chưa có trong stauts) ErrorRecordEditor

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 528 | `processing/ErrorRecordEditor.tsx:304` | Chữ | Tất cả ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 529 | `processing/ErrorRecordEditor.tsx:314` | Chữ | Chưa xử lý ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 530 | `processing/ErrorRecordEditor.tsx:324` | Chữ | Đã sửa ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 531 | `processing/ErrorRecordEditor.tsx:612` | Chữ | Hoàn tác | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) FeedbackManagement

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 532 | `processing/FeedbackManagement.tsx:216` | Chữ | Tất cả ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 533 | `processing/FeedbackManagement.tsx:226` | Chữ | Đã gửi ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 534 | `processing/FeedbackManagement.tsx:236` | Chữ | Đang chờ ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 535 | `processing/FeedbackManagement.tsx:246` | Chữ | Đã xử lý ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 536 | `processing/FeedbackManagement.tsx:435` | Chữ | Nhắc nhở | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) LGSPConnectionList

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 537 | `processing/LGSPConnectionList.tsx:183` | Icon | Test kết nối | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) PerformanceDashboard

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 538 | `processing/PerformanceDashboard.tsx:139` | Chữ | 7 ngày | Cần PM quy định (nhãn không có trong artifact) | |
| 539 | `processing/PerformanceDashboard.tsx:149` | Chữ | 30 ngày | Cần PM quy định (nhãn không có trong artifact) | |
| 540 | `processing/PerformanceDashboard.tsx:159` | Chữ | 90 ngày | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) ProcessingConfigManager

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 541 | `processing/ProcessingConfigManager.tsx:255` | Chữ | Quản lý quy tắc | Cần PM quy định (nhãn không có trong artifact) | |
| 542 | `processing/ProcessingConfigManager.tsx:262` | Chữ | Phân loại dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 543 | `processing/ProcessingConfigManager.tsx:570` | Chữ | Bắt đầu chạy | Xanh đặc (P) — tác vụ chính G19 | |

### processing — (chưa có trong stauts) ProcessingConfigModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 544 | `processing/ProcessingConfigModal.tsx:184` | Chữ | + Thêm quy tắc | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) ProcessingReport

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 545 | `processing/ProcessingReport.tsx:411` | Chữ | Tải báo cáo PDF | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) ProcessingSecurityDbPage

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 546 | `pages/processing/ProcessingSecurityDbPage.tsx:26` | Chữ | Danh sách dữ liệu | Cần PM quy định (nhãn không có trong artifact) | |
| 547 | `pages/processing/ProcessingSecurityDbPage.tsx:34` | Chữ | Danh sách dữ liệu cảnh báo | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) RuleManagementModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 548 | `processing/RuleManagementModal.tsx:659` | Chữ | ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 549 | `processing/RuleManagementModal.tsx:726` | Chữ | Chọn tất cả | Chữ xanh (T) | |
| 550 | `processing/RuleManagementModal.tsx:732` | Chữ | Bỏ chọn tất cả | Chữ xanh (T) | |

### processing — (chưa có trong stauts) RuleTemplateManager

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 551 | `processing/RuleTemplateManager.tsx:131` | Chữ | Template TRONG NGÀNH | Cần PM quy định (nhãn không có trong artifact) | |
| 552 | `processing/RuleTemplateManager.tsx:146` | Chữ | Template NGOÀI NGÀNH | Cần PM quy định (nhãn không có trong artifact) | |
| 553 | `processing/RuleTemplateManager.tsx:171` | Chữ | Import từ file | Viền xanh (O) — cùng nhóm Tải lên (G16) | |

### processing — (chưa có trong stauts) VisualQueryBuilder

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 554 | `processing/VisualQueryBuilder.tsx:334` | Chữ | Lấy giá trị | Cần PM quy định (nhãn không có trong artifact) | |
| 555 | `processing/VisualQueryBuilder.tsx:354` | Chữ | Điều kiện lọc | Cần PM quy định (nhãn không có trong artifact) | |

### processing — (chưa có trong stauts) WarningDataList

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 556 | `processing/WarningDataList.tsx:346` | Chữ | Sửa tất cả ( ) | Cần PM quy định (nhãn không có trong artifact) | |
| 557 | `processing/WarningDataList.tsx:462` | Icon | Áp dụng đề xuất | Cần PM quy định (nhãn không có trong artifact) | |

### provisioning — (chưa có trong stauts) AccountScopeSection

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 558 | `pages/provisioning/scope/AccountScopeSection.tsx:118` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### provisioning — (chưa có trong stauts) ProvisionAccountModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 559 | `pages/provisioning/modals/ProvisionAccountModal.tsx:188` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### provisioning — (chưa có trong stauts) ProvisionPublishDetailModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 560 | `pages/provisioning/modals/ProvisionPublishDetailModal.tsx:82` | Chữ | Tải về | Thanh công cụ: viền xám (N) · file đính kèm: chữ xanh (T) | |

### provisioning — (chưa có trong stauts) ScopeDimensionTab

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 561 | `pages/provisioning/scope/ScopeDimensionTab.tsx:408` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### provisioning — (chưa có trong stauts) ScopeValueInputs

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 562 | `pages/provisioning/scope/ScopeValueInputs.tsx:100` | Chữ | Chọn tất cả | Chữ xanh (T) | |
| 563 | `pages/provisioning/scope/ScopeValueInputs.tsx:101` | Chữ | Bỏ chọn | Cần PM quy định (nhãn không có trong artifact) | |

### user — (chưa có trong stauts) ChangeBackgroundModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 564 | `user/ChangeBackgroundModal.tsx:97` | Icon | Check | Icon nhóm Duyệt #059669 — nhưng nút không có tooltip, cần thêm tooltip | |

### user — (chưa có trong stauts) ImportExcelModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 565 | `user/ImportExcelModal.tsx:234` | Chữ | Tải file mẫu Excel | Cần PM quy định (nhãn không có trong artifact) | |
| 566 | `user/ImportExcelModal.tsx:362` | Chữ | Nhập người dùng hợp lệ | Viền xanh (O) — cùng nhóm Tải lên (G16) | |

### user — (chưa có trong stauts) ResetPasswordModal

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 567 | `user/ResetPasswordModal.tsx:107` | Icon | CheckCircle | Cần PM quy định (nhãn không có trong artifact) | |

### Đăng Nhập & Core — Màn hình Đăng nhập

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 568 | `pages/LoginPage.tsx:160` | Icon | LogIn | Cần PM quy định (nhãn không có trong artifact) | |

### Đối Soát Dữ Liệu — Template đối soát (dùng chung cho các trang đối soát)

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 569 | `pages/reconciliation/ReconciliationTemplate.tsx:167` | Icon | IconComponent | Cần PM quy định (nhãn không có trong artifact) | |

### Đối Soát Dữ Liệu — Trang thiết lập đối soát tổng

| # | Vị trí | Loại | Nút / tooltip | Đề xuất | Chốt |
| --- | --- | --- | --- | --- | --- |
| 570 | `pages/ReconciliationSetupPage.tsx:655` | Chữ | Quản lý | Cần PM quy định (nhãn không có trong artifact) | |
| 571 | `pages/ReconciliationSetupPage.tsx:672` | Chữ | Thiết lập | Cần PM quy định (nhãn không có trong artifact) | |
| 572 | `pages/ReconciliationSetupPage.tsx:689` | Chữ | Log | Cần PM quy định (nhãn không có trong artifact) | |
