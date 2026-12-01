
# BÀI TẬP 04 – THÊM VÀ HIỂN THỊ DỮ LIỆU MONGODB

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Lớp: CD-CNTT18A
- Môn học: Lập trình NodeJS
- Bài 3: Module, File System và cơ sở dữ liệu

## 2. Mục tiêu bài tập

Sử dụng NodeJS kết nối MongoDB, thêm dữ liệu sinh viên
và hiển thị danh sách sinh viên trên Terminal.

## 3. Nội dung thực hiện

- Kết nối MongoDB tại địa chỉ 127.0.0.1:27017.
- Sử dụng database qlsinhvien.
- Sử dụng collection students.
- Thêm 3 sinh viên bằng insertMany().
- Mỗi sinh viên gồm masv, hoten, tuoi, diem.
- Sử dụng find() để hiển thị danh sách sinh viên.
- Kiểm tra tránh thêm trùng dữ liệu.
- Đóng kết nối MongoDB sau khi hoàn thành.

## 4. Các lệnh thực hiện

Khởi tạo dự án:

```bash
npm.cmd init -y
```

Cài đặt thư viện MongoDB:

```bash
npm.cmd install mongodb
```

Chạy chương trình:

```bash
node bai04.js
```

## 5. Dữ liệu sinh viên

| Mã sinh viên | Họ và tên | Tuổi | Điểm |
|---|---|---|---|
| SV001 | Đỗ Trung Ngọc Bảo | 20 | 8.5 |
| SV002 | Nguyễn Minh Anh | 19 | 7.5 |
| SV003 | Trần Quốc Huy | 20 | 6.5 |

## 6. Hình ảnh thực hiện

### 6.1. Mã nguồn chương trình

![MaNguon](images/01_MaNguon.png)

### 6.2. Kết nối MongoDB thành công

![KetNoiMongoDB](images/02_KetNoiMongoDB.png)

### 6.3. Thêm dữ liệu sinh viên

![ThemSinhVien](images/03_ThemSinhVien.png)

### 6.4. Hiển thị danh sách sinh viên

![DanhSachSinhVien](images/04_DanhSachSinhVien.png)

### 6.5. Kiểm tra dữ liệu trong MongoDB Compass

![DuLieuMongoDB](images/05_DuLieuMongoDB.png)

## 7. Kết quả

- Kết nối MongoDB thành công.
- Thêm thành công 3 sinh viên.
- Hiển thị đầy đủ thông tin sinh viên trên Terminal.
- Dữ liệu được lưu trong collection students.
- Đóng kết nối MongoDB thành công.

Chương trình đáp ứng các yêu cầu của bài thực hành.
