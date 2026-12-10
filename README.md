# LAB3-HE194722

Ứng dụng quản lý sinh viên sử dụng React, React Router và React Bootstrap.

## Chức năng

- Trang chủ hiển thị số lượng sinh viên theo ngành.
- Danh sách sinh viên hỗ trợ tìm theo tên hoặc mã, lọc ngành, sắp xếp GPA và phân trang.
- Trang chi tiết hiển thị thông tin sinh viên theo mã.

## Chạy dự án

```sh
npm install
npm start
```

Truy cập http://localhost:3000. Nếu PowerShell chặn `npm.ps1`, dùng `npm.cmd install` và `npm.cmd start`.

## Kiểm tra

```sh
npm test -- --watchAll=false --runInBand
npm run build
```

Dữ liệu sinh viên nằm trong `src/datas/student.js`. Bản build được tạo trong thư mục `build`.