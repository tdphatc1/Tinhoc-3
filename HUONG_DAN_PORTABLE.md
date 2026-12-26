# Hướng dẫn đóng gói & sử dụng Tin học 3 (KNTT)

Dự án **Tin học 3 — Cùng Minh, An & Khoa** đã được cấu hình sẵn để sử dụng theo 3 cách tiện lợi:

---

## Cách 1: Xuất bản Web để dùng ngay & tạo link giao bài

1. Bấm nút **Publish (Xuất bản)** để đưa ứng dụng lên địa chỉ web công khai.
2. Mở ứng dụng → vào **Trắc nghiệm → Tạo link HTML giao bài**.
3. Điền thông tin giáo viên (tuỳ chọn Email hoặc Google Sheets Web App) rồi bấm **Sao chép link** gửi cho học sinh làm trực tiếp trên máy tính hoặc điện thoại.

---

## Cách 2: Xuất file Portable `.exe` chạy trên Windows (không cần cài đặt)

Bản **Portable** chỉ gồm **1 file `.exe` duy nhất** (`TinHoc3_KNTT_Portable_1.0.0.exe`): chép vào USB mở ngay trên máy tính phòng tin học hoặc ở nhà. Tiến độ học, số sao, điểm kiểm tra và tên học sinh tự lưu vào thư mục `TinHoc3_DuLieu` ngay cạnh file `.exe` (khi thư mục cho phép ghi).

### Tự động xuất bằng GitHub (không cần cài phần mềm)
1. Đồng bộ dự án này lên kho lưu trữ **GitHub** của bạn.
2. Mở kho lưu trữ → tab **Actions** → chọn **Build Windows Portable EXE** → bấm **Run workflow**.
3. Chờ 2–4 phút đến khi có dấu tích xanh → mở lần chạy vừa xong → mục **Artifacts** → tải **`TinHoc3-KNTT-Portable-Windows`**.
4. Giải nén sẽ được file **`TinHoc3_KNTT_Portable_1.0.0.exe`**.

### Hoặc tự đóng gói trên máy tính Windows
1. Tải toàn bộ mã nguồn về máy Windows (đã cài **Node.js LTS** từ `https://nodejs.org`).
2. Nhấp đúp file **`build-portable-win.bat`** ở thư mục gốc.
3. Khi xong, thư mục **`release\`** sẽ tự mở ra với file **`TinHoc3_KNTT_Portable_1.0.0.exe`**.

> **Lưu ý SmartScreen:** Do file `.exe` tự đóng gói chưa ký chứng chỉ số, lần đầu mở Windows có thể hiện bảng xanh *Windows protected your PC* → bấm **More info** → **Run anyway**.

---

## Cách 3: Gửi file bài tập trắc nghiệm `.html` offline

- Trong mục **Trắc nghiệm → Tạo link HTML giao bài**, bấm **Tải file .HTML** (hoặc **Tải cả 6 file .HTML**).
- Các file này chạy trực tiếp bằng Chrome/Edge ngay cả khi **không có mạng Internet**.
- Khi làm xong và bấm **Nộp bài**, học sinh có thể gửi kết quả về giáo viên qua **Google Sheets tự động**, **Email**, **sao chép gửi Zalo**, **tải phiếu kết quả `.txt`** hoặc **In / Lưu PDF**.
