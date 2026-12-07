
# BÀI 02 – XÂY DỰNG WEBSITE TRA CỨU SẢN PHẨM

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Mã sinh viên: CD-CNTT18A05
- Lớp: CD-CNTT18A
- Môn học: Lập trình NodeJS
- Bài 4: Xây dựng web với nền tảng Express
- Tên ứng dụng: TECH STORE

# PHẦN 1. CHẠY WEBSITE TRÊN LOCALHOST

## 2. Giới thiệu

TECH STORE là website tra cứu sản phẩm công nghệ,
được xây dựng bằng NodeJS, Express Framework,
HTML, CSS và JavaScript.

## 3. Chức năng thực hiện

- Tạo mảng dữ liệu gồm 12 sản phẩm.
- Hiển thị mã, tên, giá và danh mục sản phẩm.
- Hiển thị danh sách sản phẩm tại /products.
- Xem chi tiết sản phẩm tại /products/:id.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo mức giá tối đa.
- Xử lý trường hợp không tìm thấy sản phẩm.
- Xử lý lỗi HTTP 404.
- Thêm sản phẩm vào giỏ hàng.
- Tăng, giảm số lượng và xóa sản phẩm.
- Tính tổng tiền và thanh toán giả lập.
- Hiển thị thông tin sinh viên.

## 4. Các lệnh thực hiện

Khởi tạo dự án:

```bash
npm init -y
```

Cài đặt Express Framework:

```bash
npm install express
```

Thiết lập lệnh khởi động:

```bash
npm pkg set scripts.start="node app.js"
```

Chạy website:

```bash
node app.js
```

Hoặc:

```bash
npm start
```

Địa chỉ localhost:

http://localhost:3000

## 5. Các đường dẫn chức năng

| Đường dẫn | Chức năng |
|---|---|
| / | Trang chủ |
| /products | Danh sách sản phẩm |
| /products/SP02 | Chi tiết sản phẩm |
| /search?name=iphone | Tìm kiếm theo tên |
| /filter?maxPrice=1000000 | Lọc theo giá |
| /search?name=abcxyz | Không tìm thấy sản phẩm |
| /products/SP99 | Mã sản phẩm không tồn tại |
| /abc | Trang lỗi 404 |
| /cart | Giỏ hàng |
| /about | Giới thiệu sinh viên |

## 6. Hình ảnh thực hiện trên localhost

### 6.1. Cài đặt Express Framework

![CaiDatExpress](images/01_CaiDatExpress.png)

### 6.2. Mã nguồn dữ liệu 12 sản phẩm

![ProductsJS](images/02_ProductsJS.png)

### 6.3. Mã nguồn xử lý chức năng Express

![AppJS](images/03_AppJS.png)

### 6.4. Mã nguồn thiết kế giao diện CSS

<img width="499" height="380" alt="image" src="https://github.com/user-attachments/assets/e695b867-ca39-4534-923b-28eaf194a180" />


### 6.5. Khởi động Web Server

![ChayServer](images/05_ChayServer.png)

### 6.6. Giao diện trang chủ TECH STORE

![TrangChu](images/06_TrangChu.png)

### 6.7. Danh sách 12 sản phẩm

![DanhSachSanPham](images/07_DanhSachSanPham.png)

### 6.8. Xem chi tiết sản phẩm

![ChiTietSanPham](images/08_ChiTietSanPham.png)

### 6.9. Tìm kiếm sản phẩm theo tên

![TimKiemSanPham](images/09_TimKiemSanPham.png)

### 6.10. Lọc sản phẩm theo giá

![LocTheoGia](images/10_LocTheoGia.png)

### 6.11. Không tìm thấy sản phẩm

![KhongTimThay](images/11_KhongTimThay.png)

### 6.12. Xử lý lỗi HTTP 404

![Loi404](images/16_Loi404.png)

### 6.13. Chức năng giỏ hàng

![GioHang](images/17_GioHang.png)

### 6.14. Trang giới thiệu sinh viên

![GioiThieu](images/18_GioiThieu.png)

### 6.15. Mã sản phẩm không tồn tại

![MaSanPhamKhongTonTai](images/19_MaSanPhamKhongTonTai.png)

# PHẦN 2. TRIỂN KHAI WEBSITE TRÊN FREE HOST

## 7. Nền tảng triển khai

- Nền tảng: Render
- Loại dịch vụ: Web Service
- Ngôn ngữ: NodeJS
- Gói hosting: Free
- Chi phí: 0 USD/tháng
- CPU: 0.1 CPU
- RAM: 512 MB
- Ngày triển khai: 02/12/2026
- Trạng thái: Deploy succeeded - Live

## 8. Các bước triển khai

### Bước 1. Đưa mã nguồn lên GitHub

Tải mã nguồn website lên repository cá nhân
tại thư mục Bai04/Bt02.

![Github](images/12_Github.png)

### Bước 2. Đăng nhập Render

Truy cập https://dashboard.render.com/

Đăng nhập và xác minh tài khoản email.

### Bước 3. Tạo Web Service

- Chọn New Web Service.
- Kết nối tài khoản GitHub.
- Chọn repository NodeJS-DoTrungNgocBao.

### Bước 4. Cấu hình Web Service

| Thông số | Giá trị |
|---|---|
| Name | tech-store-ngocbao |
| Language | Node |
| Branch | main |
| Root Directory | Bai04/Bt02 |
| Build Command | npm install |
| Start Command | npm start |
| Compute | Free - $0/month |

![CauHinhRender](images/13_CauHinhRender.png)

### Bước 5. Triển khai website

Nhấn Deploy web service.

Render tải mã nguồn từ GitHub, cài đặt thư viện
và khởi động ứng dụng Express.

Kết quả triển khai:

- Build successful.
- Running npm start.
- TECH STORE đang hoạt động.
- Your service is live.
- Deploy succeeded.

![DeployThanhCong](images/14_DeployThanhCong.png)

### Bước 6. Truy cập website trực tuyến

Website đã được triển khai thành công trên Render.

![WebsiteOnline](images/15_WebsiteOnline.png)

## 9. Link website trực tuyến

[Truy cập website TECH STORE](https://tech-store-ngocbao.onrender.com)

## 10. Link mã nguồn GitHub

[GitHub - Bai04/Bt02](https://github.com/DoTrungNgocBao/NodeJS-DoTrungNgocBao/tree/main/Bai04/Bt02)

## 11. Kết luận

Website TECH STORE được xây dựng bằng Express
Framework, đáp ứng các yêu cầu hiển thị danh sách,
xem chi tiết, tìm kiếm và lọc sản phẩm.

Website đã chạy trên localhost và được triển khai
thành công trên hosting miễn phí Render.

---

Đỗ Trung Ngọc Bảo - CD-CNTT18A05
