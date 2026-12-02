
# BÀI 03 – EXPRESS MIDDLEWARE – TECH NEWS PRO

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Mã sinh viên: CD-CNTT18A05
- Lớp: CD-CNTT18A
- Môn học: Lập trình NodeJS
- Bài 4: Xây dựng web với nền tảng Express
- Tên website: TECH NEWS PRO

# PHẦN 1. CHẠY WEBSITE TRÊN LOCALHOST

## 2. Giới thiệu

TECH NEWS PRO là website tin tức công nghệ,
quản trị và thống kê máy chủ được xây dựng
bằng NodeJS và Express Framework.

## 3. Các chức năng thực hiện

- Xây dựng trang chủ /.
- Xây dựng trang tin tức /news.
- Xây dựng trang quản trị /admin.
- Xây dựng trang thống kê /stats.
- Middleware ghi thời gian truy cập.
- Middleware ghi phương thức HTTP và đường dẫn.
- Middleware đếm số lượng yêu cầu.
- Middleware kiểm soát truy cập quản trị.
- Xử lý trạng thái HTTP 200, 403 và 404.
- Hiển thị biểu đồ thống kê yêu cầu HTTP.
- Hiển thị bảng nhật ký truy cập.
- Giao diện responsive.

## 4. Công nghệ sử dụng

- NodeJS
- Express Framework
- HTML
- CSS
- JavaScript
- GitHub
- Render

## 5. Các lệnh thực hiện

Khởi tạo dự án:

```bash
npm.cmd init -y
```

Cài đặt Express:

```bash
npm.cmd install express
```

Thiết lập lệnh khởi động:

```bash
npm.cmd pkg set scripts.start="node app.js"
```

Chạy chương trình:

```bash
node app.js
```

Đường dẫn localhost:

http://localhost:3000

## 6. Cấu trúc thư mục

```text
Bt03/
├── images/
├── middleware/
│   ├── logger.js
│   ├── counter.js
│   └── auth.js
├── public/
│   └── style.css
├── app.js
├── news.js
├── package.json
├── package-lock.json
├── .gitignore
└── Readme.md
```

## 7. Các đường dẫn chức năng

| Method | Đường dẫn | Chức năng |
|---|---|---|
| GET | / | Trang chủ |
| GET | /news | Danh sách tin tức |
| GET | /news/1 | Chi tiết bài viết |
| GET | /admin | Nhập mã quản trị |
| POST | /admin | Xác thực quản trị |
| GET | /stats | Thống kê máy chủ |
| GET | /khong-ton-tai | Kiểm tra lỗi 404 |

## 8. Kiểm tra trạng thái HTTP

| Mã HTTP | Ý nghĩa |
|---|---|
| 200 | Truy cập thành công |
| 403 | Truy cập bị từ chối |
| 404 | Trang không tồn tại |

Mã truy cập quản trị giả lập: admin123.

Mã đúng cho phép truy cập khu vực quản trị.
Mã sai trả về HTTP 403.

Đây là cơ chế xác thực minh họa,
không sử dụng cho hệ thống bảo mật thực tế.

## 9. Hình ảnh thực hiện trên localhost

### 9.1. Cài đặt Express Framework

![Express](images/01_CaiDatExpress.png)

### 9.2. Logger Middleware

![Logger](images/02_LoggerMiddleware.png)

### 9.3. Counter Middleware

![Counter](images/03_CounterMiddleware.png)

### 9.4. Auth Middleware

![Auth](images/04_AuthMiddleware.png)

### 9.5. Mã nguồn app.js

![AppJS](images/05_AppJS.png)

### 9.6. Mã nguồn thiết kế giao diện

![CSS](images/06_StyleCSS.png)

### 9.7. Khởi động máy chủ

![Server](images/07_ChayServer.png)

### 9.8. Giao diện trang chủ

![TrangChu](images/08_TrangChu.png)

### 9.9. Trang tin tức công nghệ

![TinTuc](images/09_TrangTinTuc.png)

### 9.10. Trang nhập mã quản trị

![NhapMa](images/10_NhapMaQuanTri.png)

### 9.11. Truy cập quản trị thành công HTTP 200

![HTTP200](images/11_QuanTriThanhCong200.png)

### 9.12. Truy cập bị từ chối HTTP 403

![HTTP403](images/12_TruyCapBiTuChoi403.png)

### 9.13. Thống kê số lượng yêu cầu

![ThongKe](images/13_TrangThongKe.png)

### 9.14. Xử lý lỗi HTTP 404

![HTTP404](images/14_Loi404.png)

### 9.15. Server Logs trên localhost

![LocalLogs](images/15_ServerLogsLocal.png)

# PHẦN 2. TRIỂN KHAI WEBSITE TRÊN FREE HOST

## 10. Thông tin hosting

- Nền tảng: Render
- Loại dịch vụ: Web Service
- Ngôn ngữ: NodeJS
- Gói hosting: Free
- Chi phí gói Compute: 0 USD/tháng
- CPU: 0.1 CPU
- RAM: 512 MB
- Ngày triển khai: 02/12/2026
- Thời gian triển khai: 30,3 giây
- Trạng thái: Deploy succeeded - Live

## 11. Các bước triển khai

### Bước 1. Đưa mã nguồn lên GitHub

Tải mã nguồn vào thư mục Bai04/Bt03
trong repository NodeJS cá nhân.

![Github](images/16_Github.png)

### Bước 2. Tạo Web Service

- Truy cập https://dashboard.render.com/
- Đăng nhập tài khoản Render.
- Chọn New Web Service.
- Kết nối GitHub.
- Chọn repository NodeJS-DoTrungNgocBao.

### Bước 3. Cấu hình hosting

| Thông số | Giá trị |
|---|---|
| Name | tech-news-pro-ngocbao |
| Language | Node |
| Branch | main |
| Root Directory | Bai04/Bt03 |
| Build Command | npm install |
| Start Command | npm start |
| Compute | Free - $0/month |

![Render](images/17_CauHinhRender.png)

### Bước 4. Triển khai website

Nhấn Deploy web service.

Render tải mã nguồn từ GitHub,
cài đặt Express và khởi động máy chủ.

Kết quả triển khai: Deploy succeeded - Live.

![Deploy](images/18_DeployThanhCong.png)

### Bước 5. Truy cập website trực tuyến

Mở website được triển khai trên Render
và kiểm tra các chức năng của ứng dụng.

![Online](images/19_WebsiteOnline.png)

### Bước 6. Quan sát Server Logs trên hosting

Thực hiện truy cập các trang:

- Trang chủ.
- Trang tin tức.
- Trang quản trị với mã đúng.
- Trang quản trị với mã sai.
- Trang không tồn tại.
- Trang thống kê.

Mở mục Logs trên Render để quan sát:

- Thời gian truy cập.
- Phương thức HTTP GET và POST.
- Đường dẫn truy cập.
- Trạng thái HTTP 200, 403 và 404.
- Thời gian xử lý yêu cầu.

![RenderLogs](images/20_ServerLogsRender.png)

## 12. Link website trực tuyến

[TECH NEWS PRO - Render](https://tech-news-pro-ngocbao.onrender.com)

## 13. Link mã nguồn GitHub

[GitHub - Bai04/Bt03](https://github.com/DoTrungNgocBao/NodeJS-DoTrungNgocBao/tree/main/Bai04/Bt03)

## 14. Kết luận

Website minh họa các chức năng Middleware
trong Express Framework:

- Ghi nhật ký truy cập.
- Đếm số lượng yêu cầu.
- Kiểm soát truy cập quản trị.
- Xử lý trạng thái HTTP.
- Thống kê và quan sát Server Logs.

Ứng dụng đã chạy trên localhost
và triển khai thành công trên Render.

Dữ liệu thống kê được lưu trong bộ nhớ
và đặt lại khi máy chủ khởi động lại.

---

Đỗ Trung Ngọc Bảo - CD-CNTT18A05
