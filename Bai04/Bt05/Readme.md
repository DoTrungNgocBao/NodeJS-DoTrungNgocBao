# BÀI 05 – XÂY DỰNG WEBSITE QUẢN LÝ THƯ VIỆN

# 🌿 GREEN LIBRARY SYSTEM

> Gieo tri thức, nuôi dưỡng tương lai.

![NodeJS](https://img.shields.io/badge/Node.js-Express-339933)
![EJS](https://img.shields.io/badge/Template-EJS-green)
![MVC](https://img.shields.io/badge/Architecture-MVC-blue)
![Render](https://img.shields.io/badge/Hosting-Render-purple)

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Môn học: Lập trình NodeJS
- Bài 4: Xây dựng web với nền tảng Express Framework
- Bài tập 05: Xây dựng website quản lý thư viện
- Tên ứng dụng: Green Library System

## 2. Giới thiệu đề tài

Green Library System là website quản lý thư viện được
xây dựng bằng Node.js, Express Framework và EJS
Template Engine theo mô hình MVC.

Ứng dụng giúp người dùng quản lý danh sách sách,
tra cứu thông tin, thêm sách mới, chỉnh sửa, xóa sách
và theo dõi số lượng sách trong thư viện.

Giao diện được thiết kế theo phong cách thiên nhiên,
sử dụng màu xanh rừng kết hợp trắng kem, tạo cảm giác
thân thiện, hiện đại và dễ sử dụng.

## 3. Đường dẫn ứng dụng

### Website trực tuyến

https://green-library-ngocbao.onrender.com

### Mã nguồn GitHub

https://github.com/DoTrungNgocBao/NodeJS-DoTrungNgocBao/tree/main/Bai04/Bt05

### Website trên máy cá nhân

http://localhost:3005/books

## 4. Mục tiêu bài thực hành

- Vận dụng kiến thức Node.js và Express Framework.
- Tổ chức mã nguồn theo mô hình MVC.
- Sử dụng EJS để xây dựng giao diện động.
- Thực hiện các thao tác quản lý dữ liệu CRUD.
- Xây dựng chức năng tìm kiếm và lọc dữ liệu.
- Sử dụng Middleware ghi nhật ký truy cập.
- Xây dựng Middleware xử lý lỗi.
- Kiểm tra tính hợp lệ của dữ liệu.
- Triển khai website trên hosting miễn phí.
- Tiếp nhận phản hồi để cải tiến ứng dụng.

## 5. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| Node.js | Môi trường chạy JavaScript phía máy chủ |
| Express | Xây dựng Web Server và định tuyến |
| EJS | Template Engine hiển thị giao diện |
| HTML5 | Xây dựng cấu trúc trang web |
| CSS3 | Thiết kế giao diện và Responsive |
| JavaScript | Xử lý tương tác người dùng |
| JSON | Lưu trữ dữ liệu sách |
| MVC | Tổ chức mã nguồn |
| GitHub | Lưu trữ và quản lý mã nguồn |
| Render | Triển khai website trực tuyến |

## 6. Các chức năng của ứng dụng

- Hiển thị danh sách 12 đầu sách.
- Hiển thị hình ảnh bìa sách trực tuyến.
- Xem chi tiết thông tin từng quyển sách.
- Thêm sách mới vào thư viện.
- Chỉnh sửa thông tin sách.
- Xóa sách có hộp thoại xác nhận.
- Tìm kiếm sách theo mã sách.
- Tìm kiếm theo tên sách và tác giả.
- Hỗ trợ tìm kiếm tiếng Việt không dấu.
- Lọc sách theo thể loại.
- Thống kê tổng số đầu sách.
- Thống kê tổng số lượng sách.
- Thống kê số thể loại.
- Thống kê số đầu sách đã hết.
- Kiểm tra dữ liệu nhập vào.
- Kiểm tra mã sách trùng lặp.
- Hiển thị thông báo khi thao tác thành công.
- Middleware ghi nhật ký truy cập.
- Middleware xử lý lỗi HTTP 404 và 500.
- Giao diện tương thích với nhiều kích thước màn hình.

---

# PHẦN I. TRIỂN KHAI TRÊN MÁY CÁ NHÂN (LOCALHOST)

## 1. Cấu trúc thư mục dự án

```text
Bt05/
│
├── controllers/
│   └── bookController.js
│
├── data/
│   └── books.json
│
├── middleware/
│   ├── logger.js
│   └── errorHandler.js
│
├── models/
│   └── bookModel.js
│
├── routes/
│   └── bookRoutes.js
│
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   ├── footer.ejs
│   │   └── form.ejs
│   ├── index.ejs
│   ├── detail.ejs
│   ├── add.ejs
│   ├── edit.ejs
│   └── error.ejs
│
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
│
├── images/
│   ├── 01_TrangChu.png
│   ├── 02_DanhSachSach.png
│   ├── 03_ChiTietSach.png
│   ├── 04_TimKiemSach.png
│   ├── 05_LocTheLoai.png
│   ├── 06_ThemSach.png
│   ├── 07_ThemThanhCong.png
│   ├── 08_KiemTraDuLieu.png
│   ├── 09_SuaSach.png
│   ├── 10_SuaThanhCong.png
│   ├── 11_XacNhanXoa.png
│   ├── 12_XoaThanhCong.png
│   ├── 13_Loi404.png
│   ├── 14_CauTrucMVC.png
│   ├── 15_MiddlewareLogger.png
│   ├── 16_KiemThuBanHoc.png
│   ├── 17_TrienKhaiRender.png
│   ├── 18_WebsiteOnline.png
│   └── 19_RenderLogs.png
│
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── Readme.md
```

## 2. Phân tích mô hình MVC

### 2.1. Model

Tập tin:

```text
models/bookModel.js
```

Model chịu trách nhiệm quản lý dữ liệu sách được lưu
trong tập tin JSON.

Các chức năng chính:

- Đọc toàn bộ dữ liệu sách.
- Tìm sách theo mã sách.
- Thêm sách mới.
- Cập nhật thông tin sách.
- Xóa sách.
- Tìm kiếm và lọc sách.
- Thống kê dữ liệu thư viện.

### 2.2. View

Thư mục:

```text
views/
```

View sử dụng EJS Template Engine kết hợp HTML và CSS
để hiển thị dữ liệu từ Controller.

Các giao diện gồm:

- Trang danh sách sách.
- Trang chi tiết sách.
- Trang thêm sách mới.
- Trang chỉnh sửa sách.
- Trang thông báo lỗi.
- Header và Footer dùng chung.
- Biểu mẫu nhập thông tin sách.

### 2.3. Controller

Tập tin:

```text
controllers/bookController.js
```

Controller tiếp nhận yêu cầu từ người dùng,
kiểm tra dữ liệu, gọi Model để xử lý nghiệp vụ
và trả kết quả về View.

### 2.4. Routes

Tập tin:

```text
routes/bookRoutes.js
```

Routes chịu trách nhiệm định tuyến các yêu cầu HTTP
đến những chức năng tương ứng trong Controller.

### 2.5. Middleware

Thư mục:

```text
middleware/
```

Gồm hai tập tin:

- logger.js: Ghi nhật ký truy cập.
- errorHandler.js: Xử lý lỗi phát sinh.

### 2.6. Luồng xử lý của ứng dụng

```text
Người dùng
    ↓
HTTP Request
    ↓
Express Server
    ↓
Middleware Logger
    ↓
Routes
    ↓
Controller
    ↓
Model
    ↓
Dữ liệu JSON
    ↓
Controller
    ↓
View EJS
    ↓
HTTP Response
    ↓
Trình duyệt
```

## 3. Các lệnh thực hiện

### 3.1. Tạo thư mục dự án

```powershell
cd C:\
mkdir Bt05
cd Bt05
code .
```

### 3.2. Khởi tạo dự án Node.js

```powershell
npm.cmd init -y
```

Lệnh trên tạo tập tin package.json để quản lý
thông tin và các thư viện của dự án.

### 3.3. Cài đặt Express và EJS

```powershell
npm.cmd install express ejs
```

Trong đó:

- Express dùng để xây dựng máy chủ web.
- EJS dùng để hiển thị giao diện động.

### 3.4. Cài đặt lại thư viện của dự án

```powershell
npm.cmd install
```

### 3.5. Kiểm tra cú pháp JavaScript

```powershell
node --check app.js
```

```powershell
node --check controllers/bookController.js
```

### 3.6. Kiểm tra cú pháp EJS

```powershell
node -e "require('ejs').compile(require('fs').readFileSync('views/index.ejs','utf8')); console.log('EJS OK')"
```

### 3.7. Khởi chạy máy chủ

```powershell
node app.js
```

Hoặc:

```powershell
npm.cmd start
```

### 3.8. Khởi chạy trên cổng 3005

```powershell
$env:PORT = "3005"
node app.js
```

### 3.9. Truy cập ứng dụng

Mở trình duyệt và truy cập:

http://localhost:3005/books

### 3.10. Dừng máy chủ

Sử dụng tổ hợp phím:

```text
Ctrl + C
```

## 4. Thiết kế dữ liệu sách

Dữ liệu được lưu trong tập tin:

```text
data/books.json
```

Mỗi quyển sách có các thuộc tính sau:

| Thuộc tính | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| id | String | Mã sách |
| title | String | Tên sách |
| author | String | Tác giả |
| category | String | Thể loại |
| year | Number | Năm xuất bản |
| quantity | Number | Số lượng |

Ví dụ dữ liệu:

```json
{
  "id": "S001",
  "title": "Dế Mèn Phiêu Lưu Ký",
  "author": "Tô Hoài",
  "category": "Văn học",
  "year": 1941,
  "quantity": 15
}
```

### 4.1. Danh sách dữ liệu ban đầu

| Mã sách | Tên sách | Số lượng |
|---|---|---:|
| S001 | Dế Mèn Phiêu Lưu Ký | 15 |
| S002 | Mắt Biếc | 12 |
| S003 | Tôi Thấy Hoa Vàng Trên Cỏ Xanh | 20 |
| S004 | Cho Tôi Xin Một Vé Đi Tuổi Thơ | 18 |
| S005 | Nhà Giả Kim | 10 |
| S006 | Đắc Nhân Tâm | 25 |
| S007 | Tuổi Trẻ Đáng Giá Bao Nhiêu | 16 |
| S008 | Hoàng Tử Bé | 8 |
| S009 | Clean Code | 9 |
| S010 | JavaScript: The Good Parts | 7 |
| S011 | Lược Sử Thời Gian | 11 |
| S012 | Không Gia Đình | 0 |

### 4.2. Thống kê dữ liệu ban đầu

| Nội dung | Kết quả |
|---|---:|
| Tổng số đầu sách | 12 |
| Tổng số lượng sách | 151 |
| Tổng số thể loại | 5 |
| Số đầu sách đã hết | 1 |

### 4.3. Hình ảnh bìa sách

Website sử dụng đường dẫn hình ảnh trực tuyến,
được khai báo trong tập tin app.js theo mã sách.

Nguồn cung cấp hình ảnh:

- Open Library
- NetaBooks
- Bizweb CDN

Khi hình ảnh không tải được, ứng dụng sẽ hiển thị
bìa sách thay thế theo phong cách Green Library.

## 5. Các Routes của ứng dụng

| HTTP Method | Đường dẫn | Chức năng |
|---|---|---|
| GET | / | Chuyển hướng đến danh sách sách |
| GET | /books | Hiển thị danh sách sách |
| GET | /books/add | Hiển thị form thêm sách |
| POST | /books/add | Xử lý thêm sách |
| GET | /books/:id | Xem chi tiết sách |
| GET | /books/:id/edit | Hiển thị form sửa sách |
| POST | /books/:id/edit | Cập nhật thông tin sách |
| POST | /books/:id/delete | Xóa sách |
| GET | /books?keyword=... | Tìm kiếm sách |
| GET | /books?category=... | Lọc sách theo thể loại |

## 6. Kiểm tra tính hợp lệ của dữ liệu

Ứng dụng thực hiện kiểm tra dữ liệu ở cả giao diện
và phía máy chủ.

Các điều kiện kiểm tra:

- Mã sách không được để trống.
- Mã sách không được trùng lặp.
- Mã sách chỉ gồm chữ, số, dấu gạch ngang
  hoặc dấu gạch dưới.
- Tên sách không được để trống.
- Tên sách không vượt quá 150 ký tự.
- Tác giả phải có từ 1 đến 100 ký tự.
- Thể loại phải có từ 1 đến 60 ký tự.
- Năm xuất bản phải là số nguyên hợp lệ.
- Năm xuất bản không lớn hơn năm hiện tại.
- Số lượng phải là số nguyên không âm.

Khi người dùng nhập dữ liệu không hợp lệ,
hệ thống hiển thị thông báo và không lưu dữ liệu sai.

## 7. Middleware ghi nhật ký và xử lý lỗi

### 7.1. Middleware Logger

Middleware Logger ghi nhận:

- Ngày và thời gian truy cập.
- Phương thức HTTP.
- Đường dẫn truy cập.
- Mã trạng thái HTTP.
- Thời gian xử lý yêu cầu.

Ví dụ:

```text
GET /books | HTTP 200
POST /books/add | HTTP 302
POST /books/add | HTTP 400
GET /abc | HTTP 404
```

### 7.2. Middleware xử lý lỗi

| Mã HTTP | Ý nghĩa |
|---|---|
| 200 | Yêu cầu thành công |
| 302 | Chuyển hướng trang |
| 400 | Dữ liệu đầu vào không hợp lệ |
| 404 | Không tìm thấy nội dung |
| 500 | Lỗi máy chủ |

Ứng dụng sử dụng giao diện thông báo lỗi riêng
thay cho trang lỗi mặc định của Express.

---

## 8. Hình ảnh thực hiện trên localhost

### 8.1. Ảnh 01 – Trang chủ Green Library

Trang chủ hiển thị banner, thanh điều hướng,
thông tin sinh viên và các thẻ thống kê thư viện.

![TrangChu](images/01_TrangChu.png)

### 8.2. Ảnh 02 – Danh sách sách

Hiển thị danh sách 12 đầu sách cùng hình ảnh bìa,
mã sách, tên sách, tác giả, năm xuất bản và số lượng.

![DanhSachSach](images/02_DanhSachSach.png)

### 8.3. Ảnh 03 – Xem chi tiết sách

Hiển thị đầy đủ thông tin của quyển sách được chọn
và các chức năng chỉnh sửa, xóa sách.

![ChiTietSach](images/03_ChiTietSach.png)

### 8.4. Ảnh 04 – Tìm kiếm sách

Nhập từ khóa tìm kiếm và hiển thị các quyển sách
phù hợp với nội dung tìm kiếm.

![TimKiemSach](images/04_TimKiemSach.png)

### 8.5. Ảnh 05 – Lọc sách theo thể loại

Người dùng lựa chọn thể loại để hiển thị
những quyển sách thuộc nhóm tương ứng.

![LocTheLoai](images/05_LocTheLoai.png)

### 8.6. Ảnh 06 – Thêm sách mới

Nhập thông tin sách mới gồm mã sách, tên sách,
tác giả, thể loại, năm xuất bản và số lượng.

![ThemSach](images/06_ThemSach.png)

### 8.7. Ảnh 07 – Thêm sách thành công

Hệ thống lưu thông tin sách mới, hiển thị
thông báo thành công và cập nhật thống kê.

![ThemThanhCong](images/07_ThemThanhCong.png)

### 8.8. Ảnh 08 – Kiểm tra dữ liệu

Kiểm thử trường hợp nhập mã sách đã tồn tại.
Hệ thống thông báo lỗi và không thêm dữ liệu trùng.

![KiemTraDuLieu](images/08_KiemTraDuLieu.png)

### 8.9. Ảnh 09 – Chỉnh sửa thông tin sách

Hiển thị biểu mẫu chỉnh sửa dữ liệu hiện tại
của quyển sách được chọn.

![SuaSach](images/09_SuaSach.png)

### 8.10. Ảnh 10 – Chỉnh sửa thành công

Thông tin sách được cập nhật sau khi người dùng
nhấn nút lưu thay đổi.

![SuaThanhCong](images/10_SuaThanhCong.png)

### 8.11. Ảnh 11 – Xác nhận xóa sách

Hiển thị hộp thoại xác nhận trước khi thực hiện
thao tác xóa nhằm hạn chế việc xóa nhầm dữ liệu.

![XacNhanXoa](images/11_XacNhanXoa.png)

### 8.12. Ảnh 12 – Xóa sách thành công

Sau khi xác nhận, hệ thống xóa quyển sách
và cập nhật lại danh sách cùng số liệu thống kê.

![XoaThanhCong](images/12_XoaThanhCong.png)

### 8.13. Ảnh 13 – Xử lý lỗi HTTP 404

Khi truy cập đường dẫn không tồn tại, ứng dụng
hiển thị giao diện thông báo lỗi 404 và nút
quay trở về thư viện.

![Loi404](images/13_Loi404.png)

### 8.14. Ảnh 14 – Cấu trúc mã nguồn MVC

Mã nguồn được tổ chức thành Models, Views,
Controllers, Routes, Middleware và các tài nguyên
của ứng dụng.

![CauTrucMVC](images/14_CauTrucMVC.png)

### 8.15. Ảnh 15 – Middleware ghi nhật ký

Terminal hiển thị nhật ký truy cập website,
phương thức HTTP, đường dẫn, mã trạng thái
và thời gian xử lý yêu cầu.

![MiddlewareLogger](images/15_MiddlewareLogger.png)

---

## 9. Kiểm thử chức năng

| STT | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| 1 | Truy cập trang chủ | Hiển thị dữ liệu thư viện |
| 2 | Hiển thị danh sách sách | Có ít nhất 10 đầu sách |
| 3 | Xem chi tiết sách | Hiển thị đầy đủ thông tin |
| 4 | Tìm kiếm sách | Trả về kết quả phù hợp |
| 5 | Lọc theo thể loại | Hiển thị đúng nhóm sách |
| 6 | Thêm sách hợp lệ | Lưu thành công |
| 7 | Thêm mã sách bị trùng | Hiển thị thông báo lỗi |
| 8 | Nhập số lượng âm | Không cho phép lưu |
| 9 | Chỉnh sửa sách | Cập nhật dữ liệu |
| 10 | Xóa sách | Xóa sau khi xác nhận |
| 11 | Truy cập URL không tồn tại | Hiển thị lỗi 404 |
| 12 | Kiểm tra Middleware | Ghi nhật ký truy cập |

## 10. Chia sẻ ứng dụng cho bạn học kiểm thử

Website được chia sẻ thông qua đường dẫn:

https://green-library-ngocbao.onrender.com

Các nội dung đề nghị bạn học kiểm thử:

- Giao diện và bố cục website.
- Chức năng xem danh sách sách.
- Chức năng tìm kiếm và lọc sách.
- Chức năng thêm, sửa và xóa sách.
- Khả năng xử lý dữ liệu không hợp lệ.
- Mức độ thuận tiện khi sử dụng.

### 10.1. Bảng ghi nhận phản hồi

| STT | Bạn học | Nội dung kiểm thử | Phản hồi thực tế |
|---|---|---|---|
| 1 | Bạn học thứ nhất | Cập nhật theo minh chứng | Cập nhật phản hồi |
| 2 | Bạn học thứ hai | Cập nhật theo minh chứng | Cập nhật phản hồi |
| 3 | Bạn học thứ ba | Cập nhật theo minh chứng | Cập nhật phản hồi |

### 10.2. Những cải tiến đã thực hiện trong quá trình phát triển

Trong quá trình xây dựng và kiểm thử ứng dụng,
website đã được cải tiến các nội dung sau:

- Bổ sung hình ảnh bìa sách trực tuyến.
- Bổ sung bìa thay thế khi ảnh không tải được.
- Hoàn thiện giao diện Green Library.
- Khắc phục lỗi hiển thị danh sách sách.
- Khắc phục lỗi biểu mẫu thêm và sửa sách.
- Bổ sung thông báo khi thao tác thành công.
- Hoàn thiện kiểm tra mã sách trùng lặp.
- Bổ sung xác nhận trước khi xóa sách.
- Khắc phục cảnh báo CSS về line-clamp.
- Cải thiện khả năng tương thích giao diện.

### 10.3. Cải tiến dựa trên phản hồi của bạn học

Ghi rõ phản hồi nhận được và những thay đổi
đã thực hiện sau khi bạn học kiểm thử ứng dụng.

### 10.4. Ảnh 16 – Minh chứng kiểm thử với bạn học

![KiemThuBanHoc](images/16_KiemThuBanHoc.png)

---

# PHẦN II. TRIỂN KHAI WEBSITE TRÊN FREE HOST

## 1. Giới thiệu nền tảng Render

Render là nền tảng triển khai ứng dụng web,
hỗ trợ chạy các dự án Node.js và Express trực tuyến.

Ứng dụng Green Library sử dụng Render Web Service
với gói miễn phí để người dùng có thể truy cập
website thông qua Internet mà không cần chạy localhost.

## 2. Đưa mã nguồn lên GitHub

Repository:

```text
NodeJS-DoTrungNgocBao
```

Thư mục bài tập:

```text
Bai04/Bt05
```

Cấu trúc nộp bài:

```text
NodeJS-DoTrungNgocBao/
└── Bai04/
    └── Bt05/
        ├── controllers/
        ├── data/
        ├── images/
        ├── middleware/
        ├── models/
        ├── public/
        ├── routes/
        ├── views/
        ├── .gitignore
        ├── app.js
        ├── package.json
        ├── package-lock.json
        └── Readme.md
```

Không đưa thư mục node_modules lên GitHub.

## 3. Các bước triển khai trên Render

### Bước 1

Truy cập trang quản lý Render:

https://dashboard.render.com

### Bước 2

Đăng nhập Render bằng tài khoản GitHub.

### Bước 3

Chọn New và tạo Web Service mới.

### Bước 4

Kết nối repository:

```text
DoTrungNgocBao/NodeJS-DoTrungNgocBao
```

### Bước 5

Cấu hình các thông tin của Web Service.

| Nội dung | Giá trị |
|---|---|
| Service Name | green-library-ngocbao |
| Language | Node |
| Branch | main |
| Region | Singapore |
| Root Directory | Bai04/Bt05 |
| Build Command | npm ci |
| Start Command | npm start |
| Instance Type | Free |

### Bước 6

Thiết lập lệnh cài đặt thư viện:

```bash
npm ci
```

### Bước 7

Thiết lập lệnh khởi chạy ứng dụng:

```bash
npm start
```

### Bước 8

Chọn Deploy Web Service để triển khai website.

### Bước 9

Kiểm tra quá trình khởi chạy trong Render Logs.

### Bước 10

Truy cập đường dẫn website trực tuyến do Render
cung cấp và kiểm tra hoạt động của ứng dụng.

## 4. Cấu hình cổng trên Hosting

Trong tập tin app.js:

```javascript
const PORT = process.env.PORT || 3000;
```

Khởi chạy máy chủ:

```javascript
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server: http://localhost:${PORT}`);
});
```

Ứng dụng sử dụng cổng do Render cung cấp
thông qua biến môi trường PORT.

Điều này cho phép website hoạt động trên
cả máy cá nhân và môi trường hosting.

## 5. Kết quả triển khai

- Tên dịch vụ: green-library-ngocbao
- Nền tảng: Render Web Service
- Gói sử dụng: Free
- Môi trường: Node.js
- Trạng thái triển khai: Thành công
- Ngày triển khai: 07/12/2026

## 6. Đường dẫn website đã triển khai

### 🌐 GREEN LIBRARY SYSTEM

https://green-library-ngocbao.onrender.com

Truy cập trực tiếp danh sách sách:

https://green-library-ngocbao.onrender.com/books

## 7. Hình ảnh minh chứng triển khai

### 7.1. Ảnh 17 – Triển khai Render thành công

Ứng dụng được triển khai từ repository GitHub,
cài đặt các thư viện và khởi chạy trên Render.

![TrienKhaiRender](images/17_TrienKhaiRender.png)

### 7.2. Ảnh 18 – Website hoạt động trực tuyến

Green Library hoạt động trên hosting miễn phí
và có thể truy cập qua đường dẫn onrender.com.

![WebsiteOnline](images/18_WebsiteOnline.png)

### 7.3. Ảnh 19 – Nhật ký hoạt động trên Render

Render Logs ghi nhận quá trình khởi động máy chủ,
thông báo triển khai thành công và các yêu cầu HTTP.

Thông báo triển khai:

```text
Your service is live
```

Nhật ký hoạt động thể hiện các yêu cầu truy cập
với mã trạng thái HTTP 200 và 302.

![RenderLogs](images/19_RenderLogs.png)

---

# PHẦN III. ĐỐI CHIẾU YÊU CẦU BÀI THỰC HÀNH

| STT | Yêu cầu giáo viên | Nội dung thực hiện |
|---|---|---|
| 1 | Tổ chức theo mô hình MVC | Models, Views, Controllers, Routes |
| 2 | Tạo ít nhất 10 quyển sách | 12 đầu sách |
| 3 | Đầy đủ thuộc tính sách | Mã, tên, tác giả, thể loại, năm, số lượng |
| 4 | Xem danh sách sách | Có |
| 5 | Xem chi tiết sách | Có |
| 6 | Thêm sách | Có |
| 7 | Chỉnh sửa sách | Có |
| 8 | Xóa sách | Có xác nhận |
| 9 | Tìm kiếm sách | Có |
| 10 | Template Engine | EJS |
| 11 | HTML/CSS | Giao diện Green Library |
| 12 | Middleware ghi nhật ký | logger.js |
| 13 | Middleware xử lý lỗi | errorHandler.js |
| 14 | Kiểm tra dữ liệu | Kiểm tra phía máy chủ và giao diện |
| 15 | Chia sẻ cho ít nhất 3 bạn học | Minh chứng ảnh 16 và bảng phản hồi |
| 16 | Ghi nhận phản hồi và cải tiến | Mục kiểm thử bạn học |
| 17 | Nộp mã nguồn GitHub | Bai04/Bt05 |
| 18 | Hình ảnh chạy localhost | Ảnh 01 đến 15 |
| 19 | Triển khai Free Host | Render Web Service |
| 20 | Đường dẫn ứng dụng trực tuyến | Có |

---

# PHẦN IV. ĐÁNH GIÁ VÀ HƯỚNG PHÁT TRIỂN

## 1. Kết quả đạt được

- Xây dựng website quản lý thư viện theo mô hình MVC.
- Tạo dữ liệu gồm 12 đầu sách.
- Xây dựng đầy đủ chức năng quản lý sách cơ bản.
- Thiết kế giao diện mang phong cách riêng.
- Tích hợp hình ảnh bìa sách trực tuyến.
- Sử dụng Middleware ghi nhật ký và xử lý lỗi.
- Kiểm tra tính hợp lệ của dữ liệu.
- Thực hiện kiểm thử trên localhost.
- Triển khai website thành công trên Render.
- Tạo tài liệu hướng dẫn và hình ảnh minh chứng.

## 2. Ưu điểm

- Giao diện dễ nhìn và thân thiện.
- Mã nguồn được tổ chức rõ ràng.
- Các chức năng quản lý sách dễ sử dụng.
- Có thông báo khi thao tác thành công.
- Có kiểm tra dữ liệu không hợp lệ.
- Hỗ trợ tìm kiếm tiếng Việt không dấu.
- Có khả năng truy cập trực tuyến.

## 3. Hạn chế

- Dữ liệu hiện tại được lưu bằng tập tin JSON.
- Chưa tích hợp cơ sở dữ liệu MongoDB.
- Chưa có chức năng đăng nhập và phân quyền.
- Chưa hỗ trợ quản lý mượn và trả sách.
- Ảnh bìa phụ thuộc vào nguồn ảnh trực tuyến.
- Render Free có thể chuyển sang trạng thái ngủ
  khi không có người truy cập.
- Dữ liệu thay đổi trên Render Free có thể bị mất
  khi dịch vụ khởi động hoặc triển khai lại.

## 4. Hướng phát triển

- Tích hợp cơ sở dữ liệu MongoDB.
- Xây dựng hệ thống đăng nhập quản trị viên.
- Phân quyền người dùng.
- Quản lý thông tin độc giả.
- Quản lý mượn và trả sách.
- Bổ sung chức năng tải ảnh bìa sách.
- Xuất báo cáo thống kê thư viện.
- Nâng cao tính bảo mật của hệ thống.

## 5. Kết luận

Thông qua bài thực hành, em đã vận dụng kiến thức
Node.js, Express Framework, EJS Template Engine,
Middleware và mô hình MVC để xây dựng website
quản lý thư viện Green Library.

Trong quá trình thực hiện, em đã tìm hiểu cách
tổ chức mã nguồn, xử lý dữ liệu, kiểm tra thông tin,
khắc phục lỗi lập trình và thiết kế giao diện website.

Ứng dụng hỗ trợ các chức năng quản lý sách cơ bản
và đã được triển khai thành công trên Render,
giúp người dùng có thể truy cập thông qua Internet.

Bài thực hành giúp em nâng cao kỹ năng xây dựng
ứng dụng web, kiểm thử phần mềm, quản lý mã nguồn
trên GitHub và triển khai sản phẩm thực tế.

---

## THÔNG TIN TÁC GIẢ

**Sinh viên:** Đỗ Trung Ngọc Bảo

**Môn học:** Lập trình NodeJS

**Đề tài:** Green Library System

**Website:** https://green-library-ngocbao.onrender.com

---

# 🌿 GREEN LIBRARY SYSTEM

**Gieo tri thức, nuôi dưỡng tương lai.**
