
# BÀI TẬP 05 – TÌM KIẾM, CẬP NHẬT VÀ SẮP XẾP MONGODB

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Lớp: CD-CNTT18A
- Môn học: Lập trình NodeJS
- Bài 3: Module, File System và cơ sở dữ liệu

## 2. Mục tiêu bài tập

Sử dụng NodeJS kết nối MongoDB để thực hiện
tìm kiếm, sắp xếp và cập nhật dữ liệu sinh viên
trong collection students của Bài 4.

## 3. Nội dung thực hiện

- Kết nối MongoDB tại địa chỉ 127.0.0.1:27017.
- Sử dụng database qlsinhvien.
- Sử dụng collection students.
- Tìm sinh viên có điểm >= 7 bằng find() và $gte.
- Sắp xếp điểm giảm dần bằng sort().
- Cập nhật điểm sinh viên theo masv.
- Sử dụng updateOne() kết hợp $set.
- Hiển thị thông tin sau khi cập nhật.
- Đóng kết nối MongoDB sau khi hoàn thành.

## 4. Các lệnh thực hiện

Khởi tạo dự án NodeJS:

```bash
npm.cmd init -y
```

Cài đặt thư viện MongoDB:

```bash
npm.cmd install mongodb
```

Chạy chương trình:

```bash
node bai05.js
```

## 5. Dữ liệu ban đầu

| Mã SV | Họ và tên | Tuổi | Điểm |
|---|---|---|---|
| SV001 | Đỗ Trung Ngọc Bảo | 20 | 8.5 |
| SV002 | Nguyễn Minh Anh | 19 | 7.5 |
| SV003 | Trần Quốc Huy | 20 | 6.5 |
| SV004 | Rah Lan Thiên | 22 | 8.0 |

Sinh viên SV004 được bổ sung vào collection students
bằng MongoDB Compass trước khi chạy Bài 5.

## 6. Kết quả sau khi cập nhật

Cập nhật điểm sinh viên SV003 từ 6.5 lên 9.0.

Danh sách sinh viên theo điểm giảm dần:

| Mã SV | Họ và tên | Tuổi | Điểm |
|---|---|---|---|
| SV003 | Trần Quốc Huy | 20 | 9.0 |
| SV001 | Đỗ Trung Ngọc Bảo | 20 | 8.5 |
| SV004 | Rah Lan Thiên | 22 | 8.0 |
| SV002 | Nguyễn Minh Anh | 19 | 7.5 |

## 7. Hình ảnh thực hiện

### 7.1. Mã nguồn chương trình

![MaNguon](images/01_MaNguon.png)

### 7.2. Dữ liệu sinh viên ban đầu

![DuLieuBanDau](images/02_DuLieuBanDau.png)

### 7.3. Tìm kiếm sinh viên có điểm từ 7 trở lên

![TimKiemSinhVien](images/03_TimKiemSinhVien.png)

### 7.4. Sắp xếp điểm giảm dần

![SapXepGiamDan](images/04_SapXepGiamDan.png)

### 7.5. Cập nhật điểm sinh viên

![CapNhatDiem](images/05_CapNhatDiem.png)

### 7.6. Kết quả sau khi cập nhật

![KetQuaSauCapNhat](images/06_KetQuaSauCapNhat.png)

### 7.7. Kiểm tra dữ liệu trong MongoDB Compass

![DuLieuMongoDB](images/07_DuLieuMongoDB.png)

## 8. Kết luận

- Tìm kiếm sinh viên theo điều kiện thành công.
- Sắp xếp danh sách theo điểm giảm dần chính xác.
- Cập nhật điểm sinh viên SV003 thành công.
- Hiển thị đầy đủ dữ liệu sau cập nhật.
- Dữ liệu được lưu trong MongoDB.

Chương trình đáp ứng đầy đủ yêu cầu bài thực hành.
    