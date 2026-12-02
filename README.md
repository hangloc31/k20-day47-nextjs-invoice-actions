# K20 Day 46 – Next.js + Neon Dashboard

Dashboard quản lý hóa đơn và khách hàng dùng Next.js và Neon PostgreSQL. Giao diện sáng, tối giản, responsive (Tailwind CSS).

## Cài đặt

```bash
npm install
```

## Cấu hình DATABASE_URL

1. Tạo database Neon (qua Vercel hoặc neon.tech) dành riêng cho bài này.
2. Tạo file `.env.local` ở thư mục gốc:

```env
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
```

Không đặt tiền tố `NEXT_PUBLIC_`, không commit file này lên GitHub.

3. Mở Neon SQL Editor, chạy toàn bộ nội dung `db.sql` (tạo bảng và dữ liệu mẫu: 4 customers, 12 invoices).

## Chạy ứng dụng

```bash
npm run dev
```

## URL để kiểm tra

- http://localhost:3000/
- http://localhost:3000/dashboard
- http://localhost:3000/dashboard/invoices
- http://localhost:3000/dashboard/invoices?search=Minh&page=2
- http://localhost:3000/dashboard/invoices?search=abc
- http://localhost:3000/dashboard/customers
- http://localhost:3000/db-check
