# BÀI 4 – BT04: XÂY DỰNG ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP

# CYBER SCORE – ACADEMIC PERFORMANCE SYSTEM

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Môn học: Lập trình Node.js
- Bài học: Bài 4 – Xây dựng web với nền tảng Express (Express Framework)
- Bài tập: BT04
- Tên ứng dụng: CYBER SCORE
- Phiên bản: V2.0

## 2. Giới thiệu ứng dụng

CYBER SCORE là ứng dụng web tính điểm học tập được xây dựng bằng Node.js, Express Framework và Pug Template Engine.

Ứng dụng cho phép người dùng nhập họ tên sinh viên, điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ. Hệ thống tiếp nhận dữ liệu thông qua phương thức POST, kiểm tra tính hợp lệ của dữ liệu, tính điểm trung bình theo trọng số và hiển thị kết quả xếp loại học tập.

Giao diện được thiết kế theo phong cách Cyberpunk với nền đen, màu xanh neon, hiệu ứng chuyển động, thanh tiến trình và vòng tròn hiển thị điểm trung bình.

## 3. Công nghệ sử dụng

- Node.js: Xây dựng và vận hành máy chủ.
- Express Framework: Xử lý yêu cầu HTTP và định tuyến.
- Pug Template Engine: Xây dựng giao diện website.
- HTML và CSS: Thiết kế và định dạng giao diện.
- Middleware: Kiểm tra và xử lý lỗi.
- GitHub: Quản lý và lưu trữ mã nguồn.
- Render: Triển khai ứng dụng trên free hosting.

## 4. Chức năng của ứng dụng

- Hiển thị biểu mẫu nhập thông tin sinh viên.
- Nhập điểm thường xuyên, giữa kỳ và cuối kỳ.
- Tiếp nhận dữ liệu bằng phương thức POST.
- Tính điểm trung bình theo trọng số 20%, 30% và 50%.
- Hiển thị điểm trung bình và xếp loại học tập.
- Hiển thị chi tiết điểm thành phần và điểm đóng góp.
- Hiển thị vòng tròn và thanh tiến trình điểm số.
- Thay đổi màu sắc theo từng mức xếp loại.
- Kiểm tra họ tên không được bỏ trống.
- Kiểm tra điểm hợp lệ trong khoảng từ 0 đến 10.
- Xây dựng Middleware xử lý lỗi HTTP 400, 404 và 500.
- Ghi nhật ký truy cập máy chủ.
- Hỗ trợ giao diện trên máy tính và điện thoại.
- Triển khai ứng dụng trên Render.
- Cập nhật ứng dụng thông qua GitHub.

## 5. Công thức tính điểm trung bình

ĐTB = Điểm thường xuyên × 0.2 + Điểm giữa kỳ × 0.3 + Điểm cuối kỳ × 0.5

| Thành phần điểm | Trọng số |
|---|---:|
| Điểm thường xuyên | 20% |
| Điểm giữa kỳ | 30% |
| Điểm cuối kỳ | 50% |
| Tổng cộng | 100% |

### Quy tắc xếp loại học tập

| Điểm trung bình | Xếp loại | Màu hiển thị |
|---|---|---|
| Từ 8 đến 10 | Giỏi | Xanh neon |
| Từ 6.5 đến dưới 8 | Khá | Xanh dương |
| Từ 5 đến dưới 6.5 | Trung bình | Vàng |
| Dưới 5 | Yếu | Đỏ |

---

# PHẦN I. THỰC HIỆN TRÊN MÁY CÁ NHÂN (LOCALHOST)

## 1. Cấu trúc thư mục

```text
NodeJS-DoTrungNgocBao/
└── Bai04/
    └── Bt04/
        ├── images/
        ├── middlewares/
        │   └── errorHandler.js
        ├── public/
        │   └── style.css
        ├── views/
        │   ├── layout.pug
        │   ├── index.pug
        │   ├── result.pug
        │   └── error.pug
        ├── .gitignore
        ├── bai04.js
        ├── package.json
        ├── package-lock.json
        └── Readme.md
```

## 2. Mô tả các tập tin mã nguồn

| Tập tin | Chức năng |
|---|---|
| bai04.js | Khởi tạo Express Server, định tuyến, tiếp nhận POST, kiểm tra dữ liệu và tính điểm |
| errorHandler.js | Middleware xử lý lỗi |
| layout.pug | Giao diện chung của website |
| index.pug | Trang chủ và biểu mẫu nhập điểm |
| result.pug | Hiển thị kết quả tính điểm và xếp loại |
| error.pug | Hiển thị thông báo lỗi |
| style.css | Thiết kế giao diện Cyberpunk |
| package.json | Khai báo thông tin dự án và thư viện |
| package-lock.json | Quản lý phiên bản thư viện |
| .gitignore | Loại bỏ các tập tin không cần thiết khi đăng GitHub |
| images | Lưu trữ hình ảnh minh chứng |
| Readme.md | Tài liệu mô tả bài tập |

## 3. Các lệnh thực hiện

### 3.1. Khởi tạo dự án

Thực hiện khi chưa có tập tin package.json:

```bash
npm init -y
```

### 3.2. Cài đặt thư viện Express và Pug

```bash
npm install express pug
```

Đối với PowerShell trên Windows:

```bash
npm.cmd install express pug
```

### 3.3. Cài đặt thư viện từ mã nguồn có sẵn

```bash
npm install
```

Hoặc:

```bash
npm.cmd install
```

### 3.4. Khởi động máy chủ

```bash
node bai04.js
```

Hoặc:

```bash
npm start
```

Đối với PowerShell:

```bash
npm.cmd start
```

### 3.5. Truy cập ứng dụng

Mở trình duyệt và truy cập:

http://localhost:3000

### 3.6. Dừng máy chủ

Nhấn tổ hợp phím:

```text
Ctrl + C
```

## 4. Các đường dẫn xử lý trong ứng dụng

| Phương thức | Đường dẫn | Chức năng |
|---|---|---|
| GET | / | Hiển thị trang chủ |
| POST | /calculate | Tiếp nhận dữ liệu, tính điểm và hiển thị kết quả |
| GET | /abc | Kiểm thử đường dẫn không tồn tại, trả về HTTP 404 |

## 5. Hình ảnh thực hiện trên localhost

### Ảnh 01 – Cấu trúc thư mục

Tạo và tổ chức các tập tin mã nguồn, giao diện Pug, CSS, Middleware xử lý lỗi và thư mục hình ảnh.

![Cấu trúc thư mục](images/01_CauTrucThuMuc.png)

### Ảnh 02 – Cài đặt thư viện

Cài đặt Express Framework và Pug Template Engine để xây dựng ứng dụng.

![Cài đặt thư viện](images/02_CaiDatThuVien.png)

### Ảnh 03 – Khởi động máy chủ

Sử dụng lệnh node bai04.js để khởi chạy ứng dụng CYBER SCORE tại cổng 3000.

![Khởi động máy chủ](images/03_KhoiDongServer.png)

### Ảnh 04 – Giao diện trang chủ

Trang chủ hiển thị hệ thống tính điểm học tập, các trọng số, biểu mẫu nhập thông tin, công thức tính điểm và bảng xếp loại.

![Giao diện trang chủ](images/04_TrangChu.png)

### Ảnh 05 – Nhập thông tin sinh viên

Nhập thông tin vào biểu mẫu:

- Họ tên: Đỗ Trung Ngọc Bảo.
- Điểm thường xuyên: 8.
- Điểm giữa kỳ: 7.
- Điểm cuối kỳ: 9.

![Nhập thông tin sinh viên](images/05_NhapThongTin.png)

### Ảnh 06 – Kết quả xếp loại Giỏi

Hệ thống tiếp nhận dữ liệu bằng phương thức POST và thực hiện tính điểm.

ĐTB = 8 × 0.2 + 7 × 0.3 + 9 × 0.5 = 8.20.

Kết quả: 8.20 – Giỏi.

![Xếp loại Giỏi](images/06_XepLoaiGioi.png)

### Ảnh 07 – Kết quả xếp loại Khá

Nhập điểm thường xuyên, giữa kỳ và cuối kỳ đều bằng 7.

Kết quả: 7.00 – Khá.

![Xếp loại Khá](images/07_XepLoaiKha.png)

### Ảnh 08 – Kết quả xếp loại Trung bình

Nhập điểm thường xuyên, giữa kỳ và cuối kỳ đều bằng 6.

Kết quả: 6.00 – Trung bình.

![Xếp loại Trung bình](images/08_XepLoaiTrungBinh.png)

### Ảnh 09 – Kết quả xếp loại Yếu

Nhập điểm thường xuyên, giữa kỳ và cuối kỳ đều bằng 4.

Kết quả: 4.00 – Yếu.

![Xếp loại Yếu](images/09_XepLoaiYeu.png)

### Ảnh 10 – Kiểm tra dữ liệu điểm không hợp lệ

Nhập điểm thường xuyên bằng 11, vượt quá giới hạn cho phép.

Middleware kiểm tra dữ liệu và hiển thị thông báo lỗi HTTP 400.

![Lỗi HTTP 400](images/10_Loi400.png)

### Ảnh 11 – Kiểm tra dữ liệu bỏ trống

Không nhập họ tên sinh viên và gửi biểu mẫu.

Hệ thống hiển thị thông báo yêu cầu nhập họ và tên, đồng thời trả về trạng thái HTTP 400.

![Kiểm tra dữ liệu bỏ trống](images/11_LoiBoTrong.png)

### Ảnh 12 – Xử lý đường dẫn không tồn tại

Truy cập đường dẫn:

http://localhost:3000/abc

Middleware xử lý lỗi trả về trạng thái HTTP 404 và hiển thị giao diện thông báo lỗi.

![Lỗi HTTP 404](images/12_Loi404.png)

## 6. Bảng kiểm thử chức năng

| STT | Nội dung kiểm thử | Dữ liệu | Kết quả mong đợi |
|---|---|---|---|
| 1 | Tính điểm Giỏi | 8, 7, 9 | 8.20 – Giỏi |
| 2 | Tính điểm Khá | 7, 7, 7 | 7.00 – Khá |
| 3 | Tính điểm Trung bình | 6, 6, 6 | 6.00 – Trung bình |
| 4 | Tính điểm Yếu | 4, 4, 4 | 4.00 – Yếu |
| 5 | Điểm không hợp lệ | 11, 7, 9 | HTTP 400 |
| 6 | Bỏ trống họ tên | Không nhập họ tên | HTTP 400 |
| 7 | Đường dẫn không tồn tại | /abc | HTTP 404 |

## 7. Middleware xử lý lỗi

Ứng dụng xây dựng Middleware xử lý lỗi để kiểm tra dữ liệu đầu vào và xử lý các trường hợp phát sinh trong quá trình hoạt động.

| Mã HTTP | Ý nghĩa | Cách xử lý |
|---|---|---|
| 200 | Thành công | Hiển thị trang chủ hoặc kết quả tính điểm |
| 400 | Dữ liệu không hợp lệ | Hiển thị thông báo lỗi nhập liệu |
| 404 | Không tìm thấy | Hiển thị thông báo đường dẫn không tồn tại |
| 500 | Lỗi máy chủ | Hiển thị thông báo lỗi hệ thống |

---

# PHẦN II. TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOSTING

## 1. Đưa mã nguồn lên GitHub

Mã nguồn được lưu trữ trên GitHub theo cấu trúc thư mục Bai04/Bt04.

Tên repository: NodeJS-DoTrungNgocBao.

Nhánh sử dụng: main.

Đường dẫn repository:

https://github.com/DoTrungNgocBao/NodeJS-DoTrungNgocBao

Đường dẫn bài tập:

https://github.com/DoTrungNgocBao/NodeJS-DoTrungNgocBao/tree/main/Bai04/Bt04

Các bước thực hiện:

- Truy cập repository trên GitHub.
- Mở thư mục Bai04.
- Sử dụng chức năng Upload files.
- Tải thư mục Bt04 chứa mã nguồn lên GitHub.
- Không tải thư mục node_modules lên GitHub.
- Thực hiện Commit changes.

Nội dung commit:

```text
Add BT04 Cyber Score application
```

### Ảnh 13 – Mã nguồn trên GitHub

![Mã nguồn trên GitHub](images/13_GitHub.png)

## 2. Tạo Web Service trên Render

Sử dụng Render Free Hosting để triển khai ứng dụng CYBER SCORE.

Trang quản lý hosting:

https://dashboard.render.com/

Các bước thực hiện:

- Đăng nhập Render bằng tài khoản GitHub.
- Chọn New Web Service.
- Kết nối repository NodeJS-DoTrungNgocBao.
- Chọn nhánh main.
- Cấu hình thư mục chứa mã nguồn.
- Cấu hình lệnh cài đặt và khởi động ứng dụng.
- Chọn gói Free.
- Bật chức năng Auto-Deploy.
- Thực hiện Deploy Web Service.

## 3. Thông số cấu hình Render

| Nội dung | Giá trị |
|---|---|
| Service Name | cyber-score-ngocbao |
| Repository | NodeJS-DoTrungNgocBao |
| Branch | main |
| Runtime | Node |
| Root Directory | Bai04/Bt04 |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type | Free |
| Auto-Deploy | On Commit |

Lệnh cài đặt thư viện trên hosting:

```bash
npm install
```

Lệnh khởi động ứng dụng trên hosting:

```bash
npm start
```

Ứng dụng sử dụng biến môi trường PORT để tương thích với cổng do Render cung cấp.

```javascript
const PORT = process.env.PORT || 3000;
```

### Ảnh 14 – Cấu hình triển khai Render

![Cấu hình Render](images/14_CauHinhRender.png)

## 4. Triển khai ứng dụng lần đầu

Render kết nối với GitHub, tải mã nguồn, cài đặt thư viện và khởi động Express Server.

Kết quả triển khai:

- Trạng thái: Deploy succeeded – Live.
- Hình thức: First Deploy.
- Mã commit: 1a62b95.
- Thời gian triển khai: 25,6 giây.
- Phiên bản ban đầu: V1.0.

### Ảnh 15 – Triển khai thành công

![Triển khai thành công](images/15_DeployThanhCong.png)

### Ảnh 16 – Giao diện hosting phiên bản V1.0

Website CYBER SCORE được triển khai trên Render và có thể truy cập thông qua đường link hosting.

![Hosting phiên bản V1.0](images/16_HostingV1.png)

## 5. Cập nhật ứng dụng thông qua GitHub

Để đáp ứng yêu cầu thực hiện ít nhất một lần cập nhật ứng dụng trên hosting, tiến hành chỉnh sửa mã nguồn trực tiếp trên GitHub.

Tập tin được cập nhật:

```text
Bai04/Bt04/views/layout.pug
```

Nội dung trước khi cập nhật:

```pug
.version V1.0
```

Nội dung sau khi cập nhật:

```pug
.version V2.0
```

Đồng thời cập nhật nội dung Footer.

Trước khi cập nhật:

```pug
p ACADEMIC PERFORMANCE SYSTEM
```

Sau khi cập nhật:

```pug
p ACADEMIC PERFORMANCE SYSTEM - UPDATED
```

Nội dung commit:

```text
Update Cyber Score to version 2.0
```

Mã commit cập nhật:

```text
072acaf
```

### Ảnh 17 – Cập nhật mã nguồn trên GitHub

![Cập nhật mã nguồn GitHub](images/17_CapNhatGitHub.png)

## 6. Render tự động triển khai lại

Sau khi mã nguồn được cập nhật trên GitHub, Render phát hiện commit mới và thực hiện Auto-Deploy.

Lịch sử triển khai ghi nhận lần triển khai ban đầu, một lần tự động triển khai phiên bản cập nhật và hai lần triển khai thủ công bổ sung.

| Nội dung | Kết quả |
|---|---|
| First Deploy | Thành công |
| Auto-Deploy | Thành công |
| Manual Deploy | Thành công |
| Commit cập nhật | 072acaf |
| Trạng thái hiện tại | Live |

### Ảnh 18 – Lịch sử triển khai và cập nhật

![Render Auto-Deploy](images/18_AutoDeploy.png)

## 7. Kiểm tra phiên bản sau cập nhật

Truy cập lại đường link hosting và tải lại website bằng tổ hợp phím Ctrl + F5.

Kiểm tra phiên bản V2.0 trên thanh Header và nội dung Footer đã được cập nhật.

### Ảnh 19 – Giao diện hosting phiên bản V2.0

![Hosting phiên bản V2.0](images/19_HostingV2.png)

## 8. Kiểm thử chức năng tính điểm trên hosting

Nhập dữ liệu kiểm thử trực tiếp trên website Render:

- Họ tên: Đỗ Trung Ngọc Bảo.
- Điểm thường xuyên: 9.
- Điểm giữa kỳ: 8.
- Điểm cuối kỳ: 10.

Áp dụng công thức:

ĐTB = 9 × 0.2 + 8 × 0.3 + 10 × 0.5

ĐTB = 1.8 + 2.4 + 5.0 = 9.20.

Kết quả mong đợi: 9.20 – Giỏi.

### Ảnh 20 – Kết quả tính điểm trên hosting

![Kết quả tính điểm trên hosting](images/20_KetQuaHosting.png)

## 9. Đường link ứng dụng

### Localhost

http://localhost:3000

### Free Hosting – Render

https://cyber-score-ngocbao.onrender.com

### Mã nguồn GitHub

https://github.com/DoTrungNgocBao/NodeJS-DoTrungNgocBao/tree/main/Bai04/Bt04

Lưu ý: Ứng dụng sử dụng Render Free Hosting nên có thể phản hồi chậm khi truy cập lại sau một thời gian không hoạt động.

---

# PHẦN III. ĐỐI CHIẾU YÊU CẦU BÀI THỰC HÀNH

| STT | Yêu cầu giáo viên | Nội dung thực hiện |
|---|---|---|
| 1 | Sử dụng Pug hoặc Handlebars | Sử dụng Pug Template Engine |
| 2 | Tạo biểu mẫu nhập họ tên và ba loại điểm | Biểu mẫu tại trang chủ |
| 3 | Sử dụng phương thức POST | POST /calculate |
| 4 | Tính điểm theo trọng số 20%, 30%, 50% | Xử lý trong bai04.js |
| 5 | Hiển thị điểm trung bình và xếp loại | Giao diện result.pug |
| 6 | Kiểm tra dữ liệu đầu vào | Kiểm tra họ tên và điểm từ 0 đến 10 |
| 7 | Xây dựng Middleware xử lý lỗi | errorHandler.js |
| 8 | Triển khai trên free hosting | Render Web Service |
| 9 | Cập nhật ứng dụng thông qua GitHub | Cập nhật V1.0 lên V2.0 |
| 10 | Mô tả các lệnh thực hiện | Phần I |
| 11 | Hình ảnh chạy trên localhost | Ảnh 01 đến 12 |
| 12 | Hình ảnh triển khai trên hosting | Ảnh 13 đến 20 |
| 13 | Đường link ứng dụng đã triển khai | https://cyber-score-ngocbao.onrender.com |
| 14 | Tập tin Readme.md | Tài liệu mô tả bài tập |

# KẾT LUẬN

CYBER SCORE là ứng dụng tính điểm học tập được xây dựng bằng Node.js, Express Framework và Pug Template Engine.

Ứng dụng thực hiện các chức năng nhập thông tin sinh viên, tiếp nhận dữ liệu bằng phương thức POST, tính điểm trung bình theo trọng số, xếp loại học tập, kiểm tra dữ liệu đầu vào và xử lý lỗi bằng Middleware.

Ứng dụng đã được triển khai thành công trên Render Free Hosting và thực hiện cập nhật mã nguồn thông qua GitHub từ phiên bản V1.0 lên V2.0.

Bài thực hành giúp vận dụng kiến thức về Express Framework, Template Engine, HTTP POST, Middleware xử lý lỗi, quản lý mã nguồn GitHub và triển khai ứng dụng web trên hosting.

---

**CYBER SCORE V2.0**

**NODE.JS • EXPRESS FRAMEWORK • PUG**

**ĐỖ TRUNG NGỌC BẢO – BÀI 4 BT04**
