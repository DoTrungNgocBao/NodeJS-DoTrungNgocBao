# BÀI 05 – XÂY DỰNG RESTFUL API QUẢN LÝ CÔNG VIỆC CÁ NHÂN

# ⚡ CYBER TASK 2077

![Website Online](images/28_WebsiteOnline.png)

## 1. Thông tin sinh viên

- **Họ và tên:** Đỗ Trung Ngọc Bảo
-  **Mã SV** CDCNTT18A05
- **Lớp:** CD-CNTT18A
- **Môn học:** NodeJS
- **Tên ứng dụng:** CYBER TASK 2077
- **Chủ đề:** RESTful API quản lý công việc cá nhân.
- **Công nghệ:** Node.js, Express, MongoDB, HTML, CSS, JavaScript.

## 2. Đường dẫn ứng dụng

- Website: https://cyber-task-2077.onrender.com/
- RESTful API: https://cyber-task-2077.onrender.com/api/tasks
- System Health: https://cyber-task-2077.onrender.com/api/health
- GitHub: https://github.com/DoTrungNgocBao/NodeJS-DoTrungNgocBao/tree/main/Bai05

---

# PHẦN 1. XÂY DỰNG VÀ CHẠY ỨNG DỤNG TRÊN MÁY TÍNH

## 1.1. Giới thiệu ứng dụng

CYBER TASK 2077 là ứng dụng quản lý công việc cá nhân được xây dựng bằng Node.js kết hợp Express Framework và MongoDB.

Ứng dụng sử dụng giao diện Cyberpunk với tông màu vàng neon, xanh cyan và nền tối, giúp người dùng dễ dàng quản lý công việc, theo dõi tiến độ và kiểm tra dữ liệu thông qua RESTful API.

## 1.2. Chức năng của ứng dụng

- Hiển thị danh sách công việc.
- Xem chi tiết công việc theo ID.
- Thêm công việc mới.
- Cập nhật thông tin công việc.
- Xóa công việc.
- Tìm kiếm công việc.
- Lọc công việc theo trạng thái.
- Lọc công việc theo mức độ ưu tiên.
- Thống kê số lượng và tiến độ hoàn thành.
- Kiểm tra tính hợp lệ của dữ liệu đầu vào.
- Trả về dữ liệu dưới định dạng JSON.
- Xử lý mã trạng thái HTTP.
- Kiểm tra trạng thái kết nối cơ sở dữ liệu.

## 1.3. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| Node.js | Môi trường chạy JavaScript phía máy chủ |
| Express | Xây dựng RESTful API |
| MongoDB | Lưu trữ dữ liệu công việc |
| MongoDB Driver | Kết nối Node.js với MongoDB |
| dotenv | Quản lý biến môi trường |
| HTML | Xây dựng cấu trúc giao diện |
| CSS | Thiết kế giao diện Cyberpunk |
| JavaScript | Xử lý tương tác và gọi API |
| Postman | Kiểm thử RESTful API |
| MongoDB Compass | Quản lý cơ sở dữ liệu Local |
| MongoDB Atlas | Cơ sở dữ liệu đám mây |
| Render | Triển khai website |
| GitHub | Quản lý mã nguồn |

## 1.4. Cấu trúc mã nguồn

- `controllers/taskController.js`: Xử lý yêu cầu, kiểm tra dữ liệu và trả về kết quả.
- `models/dbConnection.js`: Quản lý kết nối MongoDB.
- `models/Task.js`: Thực hiện các thao tác truy vấn dữ liệu.
- `routes/taskRoutes.js`: Khai báo các đường dẫn RESTful API.
- `public/index.html`: Xây dựng giao diện website.
- `public/style.css`: Thiết kế giao diện Cyberpunk.
- `public/script.js`: Xử lý sự kiện và gọi API.
- `images/`: Lưu hình ảnh minh chứng.
- `postman/`: Lưu collection kiểm thử nếu đã xuất từ Postman.
- `app.js`: Khởi tạo Express Server.
- `package.json`: Quản lý thông tin và thư viện dự án.
- `package-lock.json`: Quản lý phiên bản thư viện.
- `.env`: Lưu biến môi trường trên máy cá nhân.
- `.env.example`: Mẫu cấu hình môi trường.
- `.gitignore`: Loại bỏ những file không cần đưa lên GitHub.
- `README.md`: Tài liệu hướng dẫn và báo cáo bài thực hành.

### Ảnh 01 – Cấu trúc mã nguồn

![Cấu trúc project](images/01_CauTrucProject.png)

## 1.5. Thiết kế cơ sở dữ liệu

- Database: `quanlycv`
- Collection: `tasks`

| Trường dữ liệu | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã định danh công việc |
| title | String | Tiêu đề công việc |
| description | String | Mô tả công việc |
| deadline | String | Thời hạn thực hiện |
| priority | String | Mức độ ưu tiên |
| status | String | Trạng thái công việc |
| createdAt | Date | Thời gian tạo |
| updatedAt | Date | Thời gian cập nhật |

### Mức độ ưu tiên

- `low`: Thấp.
- `medium`: Trung bình.
- `high`: Cao.

### Trạng thái công việc

- `pending`: Đang chờ.
- `in_progress`: Đang thực hiện.
- `completed`: Hoàn thành.

## 1.6. Hướng dẫn cài đặt và chạy ứng dụng

### Bước 1. Chuẩn bị môi trường

Cài đặt Node.js, npm, MongoDB Community Server, MongoDB Compass và Visual Studio Code.

### Bước 2. Tải mã nguồn

`git clone https://github.com/DoTrungNgocBao/NodeJS-DoTrungNgocBao.git`

Di chuyển vào thư mục chứa ứng dụng:

`cd NodeJS-DoTrungNgocBao/Bai05`

### Bước 3. Cài đặt thư viện

`npm.cmd install`

Các thư viện chính được sử dụng:

`npm.cmd install express@5 mongodb@6 dotenv`

### Bước 4. Cấu hình biến môi trường

Tạo file `.env` với nội dung:

- `PORT=3000`
- `MONGODB_URI=mongodb://127.0.0.1:27017`
- `DB_NAME=quanlycv`

File `.env` chỉ lưu trên máy cá nhân, không đưa thông tin đăng nhập MongoDB lên GitHub.

### Bước 5. Khởi động MongoDB và Express Server

Khởi động MongoDB Local, sau đó chạy lệnh:

`npm.cmd start`

Truy cập ứng dụng:

http://localhost:3000

Truy cập API:

http://localhost:3000/api/tasks

### Ảnh 02 – Kết nối MongoDB thành công

![Kết nối MongoDB](images/02_KetNoiMongoDB.png)

### Ảnh 03 – Kiểm tra API danh sách công việc

![API danh sách công việc](images/03_API_GetTasksBanDau.png)

API trả về dữ liệu JSON gồm success, count và data.

### Ảnh 04 – Kiểm tra trạng thái hệ thống

![System Health](images/04_API_Health.png)

Endpoint `/api/health` được sử dụng để kiểm tra trạng thái hoạt động của hệ thống.

## 1.7. Danh sách RESTful API

| STT | Method | Endpoint | Chức năng |
|---|---|---|---|
| 1 | GET | /api/tasks | Lấy danh sách công việc |
| 2 | GET | /api/tasks/:id | Xem chi tiết công việc |
| 3 | POST | /api/tasks | Thêm công việc |
| 4 | PUT | /api/tasks/:id | Cập nhật công việc |
| 5 | DELETE | /api/tasks/:id | Xóa công việc |
| 6 | GET | /api/tasks?status=completed | Lọc công việc hoàn thành |
| 7 | GET | /api/tasks?priority=high | Lọc công việc ưu tiên cao |
| 8 | GET | /api/health | Kiểm tra trạng thái hệ thống |

## 1.8. Mã trạng thái HTTP

| HTTP Status | Ý nghĩa |
|---|---|
| 200 OK | Yêu cầu thực hiện thành công |
| 201 Created | Tạo công việc thành công |
| 400 Bad Request | Dữ liệu hoặc ID không hợp lệ |
| 404 Not Found | Không tìm thấy công việc |
| 500 Internal Server Error | Lỗi máy chủ |

## 1.9. Kiểm tra dữ liệu đầu vào

Ứng dụng thực hiện kiểm tra dữ liệu trước khi lưu vào MongoDB:

- Tiêu đề không được để trống.
- Tiêu đề không vượt quá 120 ký tự.
- Mô tả không vượt quá 2000 ký tự.
- Thời hạn phải là ngày hợp lệ theo định dạng YYYY-MM-DD.
- Mức độ ưu tiên phải thuộc low, medium hoặc high.
- Trạng thái phải thuộc pending, in_progress hoặc completed.
- ID công việc phải đúng định dạng MongoDB ObjectId.
- Không cập nhật hoặc xóa công việc không tồn tại.

## 1.10. Giao diện và hình ảnh chạy thử

### Ảnh 05 – Giao diện Dashboard

![Dashboard](images/05_GiaoDienDashboard.png)

Giao diện tổng quan hiển thị số lượng công việc, trạng thái MongoDB và tiến độ hoàn thành.

### Ảnh 06 – Form thêm công việc

![Form thêm công việc](images/06_FormThemCongViec.png)

Người dùng nhập tiêu đề, mô tả, thời hạn, mức độ ưu tiên và trạng thái.

### Ảnh 07 – Thêm công việc thành công

![Thêm công việc](images/07_ThemCongViecThanhCong.png)

Công việc mới được lưu vào cơ sở dữ liệu và hiển thị trên giao diện.

### Ảnh 08 – Danh sách công việc

![Danh sách công việc](images/08_DanhSach6CongViec.png)

Hiển thị danh sách sáu công việc mẫu cùng thông tin tương ứng.

### Ảnh 09 – Xem chi tiết công việc

![Chi tiết công việc](images/09_ChiTietCongViec.png)

Hiển thị thông tin chi tiết của công việc được lựa chọn.

### Ảnh 10 – Form chỉnh sửa công việc

![Form sửa công việc](images/10_FormSuaCongViec.png)

Cho phép thay đổi các thông tin của công việc.

### Ảnh 11 – Cập nhật công việc thành công

![Cập nhật công việc](images/11_CapNhatThanhCong.png)

Dữ liệu được cập nhật thông qua phương thức PUT.

### Ảnh 12 – Hộp thoại xác nhận xóa

![Xác nhận xóa](images/12_XacNhanXoa.png)

Hiển thị thông báo xác nhận trước khi thực hiện xóa công việc.

### Ảnh 13 – Xóa công việc thành công

![Xóa thành công](images/13_XoaThanhCong.png)

Công việc được xóa khỏi MongoDB và danh sách được cập nhật.

### Ảnh 14 – Lọc công việc hoàn thành

![Lọc trạng thái](images/14_LocHoanThanh.png)

Hiển thị các công việc có trạng thái completed.

### Ảnh 15 – Lọc công việc ưu tiên cao

![Lọc ưu tiên](images/15_LocUuTienCao.png)

Hiển thị các công việc có mức độ ưu tiên high.

## 1.11. Kiểm thử RESTful API bằng Postman

Postman được sử dụng để gửi các HTTP Request đến Express Server và kiểm tra dữ liệu JSON trả về.

Base URL: `http://localhost:3000`

### Ảnh 16 – GET danh sách công việc

- Method: GET
- Endpoint: `/api/tasks`
- Kết quả mong đợi: 200 OK.

![Postman GET](images/16_Postman_GET.png)

### Ảnh 17 – POST thêm công việc

- Method: POST
- Endpoint: `/api/tasks`
- Body: raw – JSON.
- Kết quả mong đợi: 201 Created.

Dữ liệu kiểm thử:

- title: Kiểm thử Postman
- description: Thêm công việc bằng RESTful API
- deadline: 2026-12-20
- priority: high
- status: pending

![Postman POST](images/17_Postman_POST.png)

### Ảnh 18 – GET công việc theo ID

- Method: GET
- Endpoint: `/api/tasks/:id`
- Sử dụng ObjectId của công việc đã tạo.
- Kết quả mong đợi: 200 OK.

![Postman GET ID](images/18_Postman_GET_ID.png)

### Ảnh 19 – PUT cập nhật công việc

- Method: PUT
- Endpoint: `/api/tasks/:id`
- Body: raw – JSON.
- Kết quả mong đợi: 200 OK.

Dữ liệu cập nhật:

- title: Kiểm thử Postman đã cập nhật
- description: Kiểm thử phương thức PUT
- deadline: 2026-12-22
- priority: high
- status: completed

![Postman PUT](images/19_Postman_PUT.png)

### Ảnh 20 – Lọc công việc hoàn thành

- Method: GET
- Endpoint: `/api/tasks?status=completed`
- Kết quả mong đợi: 200 OK.

![Postman Filter Status](images/20_Postman_FilterStatus.png)

### Ảnh 21 – Lọc công việc ưu tiên cao

- Method: GET
- Endpoint: `/api/tasks?priority=high`
- Kết quả mong đợi: 200 OK.

![Postman Filter Priority](images/21_Postman_FilterPriority.png)

### Ảnh 22 – Kiểm thử dữ liệu không hợp lệ

- Method: POST
- Endpoint: `/api/tasks`
- Dữ liệu kiểm thử: Tiêu đề để trống.
- Kết quả mong đợi: 400 Bad Request.

![Postman 400](images/22_Postman_400.png)

Hệ thống từ chối dữ liệu không hợp lệ và trả về thông báo lỗi.

### Ảnh 23 – DELETE xóa công việc

- Method: DELETE
- Endpoint: `/api/tasks/:id`
- Kết quả mong đợi: 200 OK.

![Postman DELETE](images/23_Postman_DELETE.png)

### Ảnh 24 – Kiểm thử công việc không tồn tại

- Method: GET
- Endpoint: `/api/tasks/:id`
- Sử dụng ID của công việc vừa bị xóa.
- Kết quả mong đợi: 404 Not Found.

![Postman 404](images/24_Postman_404.png)

## 1.12. Tổng hợp các trường hợp kiểm thử

| STT | Trường hợp | HTTP mong đợi |
|---|---|---|
| 1 | Lấy danh sách công việc | 200 |
| 2 | Thêm công việc hợp lệ | 201 |
| 3 | Xem chi tiết công việc | 200 |
| 4 | Cập nhật công việc | 200 |
| 5 | Lọc trạng thái completed | 200 |
| 6 | Lọc ưu tiên high | 200 |
| 7 | Thêm công việc có tiêu đề rỗng | 400 |
| 8 | ObjectId không hợp lệ | 400 |
| 9 | Xóa công việc | 200 |
| 10 | Truy vấn công việc đã xóa | 404 |
| 11 | Xử lý lỗi máy chủ | 500 |

Mã HTTP 500 được xử lý trong chương trình nhưng chưa thực hiện kiểm thử gây lỗi máy chủ.

## 1.13. Kiểm tra dữ liệu MongoDB Local

Sử dụng MongoDB Compass kết nối với MongoDB thông qua địa chỉ:

`mongodb://127.0.0.1:27017`

Chọn database `quanlycv` và collection `tasks`.

### Ảnh 25 – Dữ liệu trong MongoDB Compass

![MongoDB Collection](images/25_MongoDB_Collection.png)

Cơ sở dữ liệu lưu trữ sáu công việc mẫu sau quá trình kiểm thử.

---

# PHẦN 2. TRIỂN KHAI ỨNG DỤNG LÊN HOSTING MIỄN PHÍ

## 2.1. Khảo sát dịch vụ triển khai

| Dịch vụ | Vai trò | Website |
|---|---|---|
| Render | Hosting ứng dụng NodeJS | https://render.com |
| MongoDB Atlas | Cơ sở dữ liệu đám mây | https://www.mongodb.com/atlas |
| GitHub | Quản lý và lưu trữ mã nguồn | https://github.com |

Ứng dụng lựa chọn Render Free Web Service kết hợp MongoDB Atlas Free Cluster để triển khai website mà không cần vận hành máy chủ cá nhân liên tục.

## 2.2. Cấu hình MongoDB Atlas

Các bước thực hiện:

1. Đăng nhập MongoDB Atlas.
2. Tạo Project.
3. Tạo Free Cluster.
4. Đặt tên Cluster là CyberTaskCluster.
5. Chọn nhà cung cấp AWS.
6. Chọn khu vực Singapore.
7. Tạo Database User.
8. Cấu hình IP Access List.
9. Lấy chuỗi kết nối Node.js Driver.
10. Cấu hình MONGODB_URI trong biến môi trường.
11. Kết nối ứng dụng với Atlas.
12. Tạo sáu công việc mẫu trên cơ sở dữ liệu đám mây.

Thông tin cấu hình:

| Thuộc tính | Giá trị |
|---|---|
| Cluster | CyberTaskCluster |
| Gói dịch vụ | Free |
| Provider | AWS |
| Region | Singapore |
| Database | quanlycv |
| Collection | tasks |
| Số lượng dữ liệu mẫu | 6 |

### Ảnh 26 – Cơ sở dữ liệu MongoDB Atlas

![MongoDB Atlas](images/26_MongoDB_Atlas.png)

## 2.3. Triển khai ứng dụng trên Render

Các bước thực hiện:

1. Đăng nhập Render.
2. Tạo Web Service.
3. Kết nối repository GitHub.
4. Chọn nhánh main.
5. Cấu hình Root Directory.
6. Thiết lập Build Command và Start Command.
7. Chọn gói Free.
8. Thêm Environment Variables.
9. Cấp quyền IP outbound của Render trên MongoDB Atlas.
10. Thực hiện Deploy.
11. Kiểm tra Logs và truy cập website.

### Cấu hình Render

| Thuộc tính | Giá trị |
|---|---|
| Service Name | cyber-task-2077 |
| Runtime | Node |
| Branch | main |
| Region | Singapore |
| Root Directory | Bai05 |
| Build Command | npm ci |
| Start Command | npm start |
| Instance Type | Free |

### Biến môi trường

| Key | Value |
|---|---|
| MONGODB_URI | Chuỗi kết nối MongoDB Atlas được lưu bí mật |
| DB_NAME | quanlycv |
| NODE_ENV | production |

Render tự cung cấp biến PORT cho ứng dụng.

### Xử lý lỗi trong quá trình triển khai

Trong quá trình triển khai, ứng dụng gặp một số vấn đề:

- Thiếu thư viện dotenv khi di chuyển mã nguồn.
- Sai định dạng MongoDB ObjectId khi kiểm thử API.
- Cấu hình MONGODB_URI chưa đúng.
- Render chưa được cấp quyền kết nối MongoDB Atlas.

Các vấn đề được xử lý bằng cách cài đặt lại thư viện, sử dụng ObjectId hợp lệ, sửa biến môi trường và bổ sung các dải IP outbound của Render vào IP Access List trên Atlas.

### Ảnh 27 – Render triển khai thành công

![Render Deploy](images/27_RenderDeploy.png)

## 2.4. Kết quả website online

Website được triển khai tại:

**https://cyber-task-2077.onrender.com/**

RESTful API:

https://cyber-task-2077.onrender.com/api/tasks

Kiểm tra trạng thái hệ thống:

https://cyber-task-2077.onrender.com/api/health

### Ảnh 28 – Website hoạt động trên Internet

![Website Online](images/28_WebsiteOnline.png)

Kết quả ghi nhận trên giao diện website online:

| Thông tin | Kết quả |
|---|---|
| Tổng công việc | 6 |
| Đang chờ | 3 |
| Đang thực hiện | 1 |
| Hoàn thành | 2 |
| Tiến độ hoàn thành | 33,33% |
| MongoDB | Online |
| Hosting | Render |

## 2.5. Bảo mật và giới hạn

- Không công khai file .env hoặc mật khẩu MongoDB.
- Sử dụng biến môi trường để quản lý chuỗi kết nối.
- Giới hạn địa chỉ IP được phép kết nối cơ sở dữ liệu.
- Kiểm tra dữ liệu đầu vào trước khi thực hiện truy vấn.
- Chỉ sử dụng dữ liệu mẫu cho website thực hành.
- Ứng dụng chưa triển khai đăng nhập và phân quyền người dùng.
- Gói Render Free có thể tạm ngừng khi không có lượt truy cập.
- Cần kiểm tra và xử lý cảnh báo bảo mật thư viện trước khi sử dụng trong môi trường thực tế.

---

# 3. ĐÁNH GIÁ KẾT QUẢ

| STT | Yêu cầu | Nội dung thực hiện |
|---|---|---|
| 1 | Xây dựng RESTful API | Sử dụng Node.js và Express |
| 2 | Thiết kế dữ liệu công việc | MongoDB collection tasks |
| 3 | Tách Models, Controllers, Routes | Có cấu trúc mã nguồn riêng |
| 4 | Hiển thị danh sách | GET /api/tasks |
| 5 | Xem chi tiết | GET /api/tasks/:id |
| 6 | Thêm công việc | POST /api/tasks |
| 7 | Cập nhật công việc | PUT /api/tasks/:id |
| 8 | Xóa công việc | DELETE /api/tasks/:id |
| 9 | Lọc trạng thái | Query status |
| 10 | Lọc mức ưu tiên | Query priority |
| 11 | Trả về JSON | Express JSON Response |
| 12 | Kiểm tra dữ liệu | Validation trong Controller |
| 13 | Xử lý HTTP Status | 200, 201, 400, 404, 500 |
| 14 | Kiểm thử API | Postman |
| 15 | Triển khai cơ sở dữ liệu online | MongoDB Atlas |
| 16 | Triển khai hosting | Render |
| 17 | Quản lý mã nguồn | GitHub |
| 18 | Báo cáo và hình ảnh minh chứng | README.md |

# 4. KẾT LUẬN

Qua bài thực hành, ứng dụng CYBER TASK 2077 được xây dựng theo kiến trúc RESTful API, kết hợp Node.js, Express Framework và MongoDB.

Ứng dụng hỗ trợ các chức năng quản lý công việc, kiểm tra dữ liệu, thống kê tiến độ và xử lý các yêu cầu HTTP.

Quá trình thực hành giúp củng cố kiến thức về tổ chức mã nguồn, xây dựng API, truy vấn MongoDB, kiểm thử bằng Postman và triển khai ứng dụng Node.js lên hosting.

Website đã hoạt động trên Render và kết nối với MongoDB Atlas, đáp ứng mục tiêu triển khai ứng dụng quản lý công việc cá nhân trên Internet.

---

**CYBER TASK 2077 – PERSONAL PRODUCTIVITY SYSTEM**

**Developed by Đỗ Trung Ngọc Bảo – CD-CNTT18A**
