# AutoBase — Từ điển Thiết bị Tự động hóa Công nghiệp

**Mở trực tiếp trên web:** [https://royengineer.github.io/AutoBase/](https://royengineer.github.io/AutoBase/)

Phát triển bởi **[@RoyEngineer](https://github.com/RoyEngineer)** · Repo: [RoyEngineer/AutoBase](https://github.com/RoyEngineer/AutoBase)

Kho từ điển và bộ công cụ kỹ sư tự động hóa công nghiệp (giao diện tiếng Việt, Light & Dark mode, tối ưu Desktop & Mobile).

## Quy mô hiện tại (v7.3 — Thuần tra cứu & Hoàn thiện trọn bộ)
- **129 loại thiết bị** công nghiệp (100% có hình ảnh/minh họa kỹ thuật)
- **103 hãng toàn cầu** (Đức, Nhật, Mỹ, Pháp, Thụy Sĩ, Hàn, Đài Loan, **20 hãng Trung Quốc đại lục**)
- **1.528 mẫu mã / order code** (có đề xuất thay thế chéo khác hãng theo thông số & Icu)
- **Trợ lý Chọn thiết bị 3 phương án giá** (8 bài toán thực tế + tự chọn thiết bị/thông số): **Cao cấp (EU/Nhật/Mỹ) · Cân bằng (Đài/Hàn) · Kinh tế (Trung Quốc)** kèm thêm trọn gói vào BOM 1 chạm
- **120 thuật ngữ** kỹ thuật & tra cứu nhanh ký hiệu IEC 81346 / ISA-5.1 P&ID
- **Tra cứu mã lỗi Biến tần (VFD Fault Lookup)** cho 6 hãng lớn (**Siemens**, **Schneider**, **Mitsubishi**, **Delta**, **INVT**, **Inovance**): 48 mã lỗi kèm nguyên nhân gốc, các bước đo VOM/Megohm & hướng dẫn khắc phục
- **12 mạch đấu nối SVG** có phóng to (DOL, Sao–Tam giác, VFD↔PLC, 4–20mA, Safety PL e, PNP/NPN, Đảo chiều 3 pha, ATS Lưới/MPĐ, PT100 2/3/4 dây, RS485 Modbus RTU, Encoder HSC, Mực nước 61F)
- **4 bảng tra nhanh ngoài xưởng** (Motor 3P 380V, IP/IK/NEMA, Mã màu dây IEC vs UL & M12, Chống cháy nổ ATEX/IECEx)
- **6 máy tính kỹ thuật** (Động cơ, Analog 4–20mA + NAMUR NE 43, Nguồn 24VDC, Sụt áp cáp IEC, Tỏa nhiệt tủ IEC 60890, Khí nén)
- **31 quy tắc giải mã mã đặt hàng** (Schneider, Siemens, ABB, Mitsubishi, Omron, SMC, AirTAC, Mean Well, UR, INVT, Inovance, Xinje, Leadshine, Hikrobot, Estun, Dobot, JAKA, AUBO, Delixi, Mornsun, Supmea, 3onedata)
- **5 sơ đồ tương tác (54 điểm gắn thiết bị)**: 3 tủ điện công nghiệp + **P&ID Trạm bơm & Xử lý nước (ISA-5.1)** + **Cell Đóng gói & Cobot / Vision (ISO/TS 15066)**, cùng **BOM đa dự án** (xuất CSV/Markdown)

## Chạy local
```bash
npm install
npm run dev
```

## Kiểm thử & build
```bash
npm test
npx tsc --noEmit
npm run build
```
