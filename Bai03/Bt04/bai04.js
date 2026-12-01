const { MongoClient } = require('mongodb');

const client = new MongoClient('mongodb://127.0.0.1:27017');

async function main() {
    try {
        // Kết nối MongoDB
        await client.connect();
        console.log('Kết nối MongoDB thành công!');

        // Chọn database và collection
        const db = client.db('qlsinhvien');
        const students = db.collection('students');

        // Danh sách sinh viên
        const data = [
            {
                masv: 'SV001',
                hoten: 'Đỗ Trung Ngọc Bảo',
                tuoi: 20,
                diem: 8.5
            },
            {
                masv: 'SV002',
                hoten: 'Nguyễn Minh Anh',
                tuoi: 19,
                diem: 7.5
            },
            {
                masv: 'SV003',
                hoten: 'Trần Quốc Huy',
                tuoi: 20,
                diem: 6.5
            }
        ];

        // Kiểm tra sinh viên đã tồn tại
        const existing = await students.find({
            masv: { $in: data.map(sv => sv.masv) }
        }).toArray();

        const newData = data.filter(
            sv => !existing.some(item => item.masv === sv.masv)
        );

        // Thêm sinh viên
        if (newData.length > 0) {
            const result = await students.insertMany(newData);
            console.log('Đã thêm ' + result.insertedCount + ' sinh viên!');
        } else {
            console.log('Sinh viên đã tồn tại!');
        }

        // Hiển thị danh sách sinh viên
        const danhSach = await students.find({}).toArray();

        console.log('\n===== DANH SÁCH SINH VIÊN =====');

        console.table(danhSach.map(sv => ({
            MaSV: sv.masv,
            HoTen: sv.hoten,
            Tuoi: sv.tuoi,
            Diem: sv.diem
        })));

        console.log('Tổng số sinh viên: ' + danhSach.length);

    } catch (error) {
        console.error('Lỗi:', error.message);
    } finally {
        await client.close();
        console.log('Đã đóng kết nối MongoDB.');
    }
}

main();