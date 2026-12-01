
const { MongoClient } = require('mongodb');

const client = new MongoClient('mongodb://127.0.0.1:27017');

async function main() {
    try {
        // Kết nối MongoDB
        await client.connect();
        console.log('Kết nối MongoDB thành công!');

        const db = client.db('qlsinhvien');
        const students = db.collection('students');

        // 1. Hiển thị dữ liệu ban đầu
        console.log('\n===== DANH SÁCH BAN ĐẦU =====');

        const banDau = await students.find({}).toArray();
        console.table(banDau);

        // 2. Tìm sinh viên có điểm >= 7
        console.log('\n===== SINH VIÊN CÓ ĐIỂM >= 7 =====');

        const timKiem = await students.find({
            diem: { $gte: 7 }
        }).toArray();

        console.table(timKiem);

        // 3. Sắp xếp điểm giảm dần
        console.log('\n===== SẮP XẾP ĐIỂM GIẢM DẦN =====');

        const sapXep = await students.find({
            diem: { $gte: 7 }
        }).sort({ diem: -1 }).toArray();

        console.table(sapXep);

        // 4. Cập nhật điểm sinh viên SV003
        console.log('\n===== CẬP NHẬT ĐIỂM =====');

        const ketQua = await students.updateOne(
            { masv: 'SV003' },
            { $set: { diem: 9.0 } }
        );

        if (ketQua.modifiedCount > 0) {
            console.log('Cập nhật điểm thành công!');
            console.log('Mã sinh viên: SV003');
            console.log('Điểm mới: 9.0');
        } else if (ketQua.matchedCount > 0) {
            console.log('Sinh viên đã có điểm 9.0.');
        } else {
            console.log('Không tìm thấy sinh viên!');
        }

        // 5. Hiển thị sinh viên sau cập nhật
        console.log('\n===== SINH VIÊN SAU CẬP NHẬT =====');

        const sinhVien = await students.find({
            masv: 'SV003'
        }).toArray();

        console.table(sinhVien);

        // 6. Hiển thị toàn bộ danh sách cuối cùng
        console.log('\n===== DANH SÁCH CUỐI CÙNG =====');

        const danhSach = await students.find({})
            .sort({ diem: -1 })
            .toArray();

        console.table(danhSach);

    } catch (error) {
        console.error('Lỗi:', error.message);
    } finally {
        await client.close();
        console.log('\nĐã đóng kết nối MongoDB.');
    }
}

main();
