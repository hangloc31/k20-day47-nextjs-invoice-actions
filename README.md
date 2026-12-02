# K20 Day 47 – Next.js + Neon Invoice Actions

Tiếp nối project buổi 46: dashboard đọc hóa đơn/khách hàng từ Neon, nay bổ sung Server Actions tạo / sửa / xóa hóa đơn. Giao diện Tailwind CSS, chạy trên Next.js 16.

## Bản deploy Vercel

**URL deploy:** `https://<ten-project>.vercel.app`

> Thay `<ten-project>` bằng URL thật sau khi import repo vào Vercel và deploy thành công, rồi commit lại README.

## Cài đặt và chạy lại ứng dụng

1. Cài dependency:

```bash
npm install
```

2. Tạo file `.env.local` ở thư mục gốc với connection string của database Neon **mới** dùng cho bài này:

```env
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
```

Không đặt tiền tố `NEXT_PUBLIC_`. File `.env.local` đã nằm trong `.gitignore` — **không đẩy file này lên GitHub**. Trên Vercel vào Project → Settings → Environment Variables và thêm biến `DATABASE_URL` với giá trị tương tự.

3. Mở Neon SQL Editor của database đó và chạy theo thứ tự:

   - Toàn bộ nội dung `db.sql` — tạo bảng `customers` (`id INTEGER`), `invoices` và 12 dòng hóa đơn mẫu của buổi 46.
   - Toàn bộ nội dung `uuid-migration.sql` — bật extension `uuid-ossp`, đổi `invoices.id` sang `UUID` với `DEFAULT uuid_generate_v4()`. Mỗi dòng mẫu cũ được cấp một UUID mới.

4. Chạy app:

```bash
npm run dev
```

Mở http://localhost:3000/dashboard/invoices để dùng các thao tác tạo/sửa/xóa.

## Route và Server Action mới

| Đường dẫn / hàm | Mô tả |
| --- | --- |
| `GET /dashboard/invoices/create` | Form tạo hóa đơn: chọn khách hàng, nhập số tiền (VNĐ), chọn `pending`/`paid`. |
| `GET /dashboard/invoices/[id]/edit` | Form sửa hóa đơn, điền sẵn giá trị cũ (`[id]` là UUID của hóa đơn). |
| `createInvoice(formData)` | `app/actions.ts`: Zod validate rồi `INSERT INTO invoices (customer_id, amount, status, date)`; Postgres tự sinh UUID cho `id`; `revalidatePath("/dashboard/invoices")` → `redirect("/dashboard/invoices")`. |
| `updateInvoice(id, formData)` | `app/actions.ts`: bind `id`, validate như lúc tạo, `UPDATE ... WHERE id = $1::uuid`, revalidate rồi redirect. |
| `deleteInvoice(id)` | `app/actions.ts`: bind `id`, `DELETE ... WHERE id = $1::uuid`, chỉ `revalidatePath` (không redirect, ở lại trang danh sách). |
| `fetchInvoiceById(id)` | `app/data.ts`: đọc một hóa đơn theo UUID để điền form sửa. `fetchCustomers()` cũng được đổi để trả thêm `id` cho ô chọn khách hàng. |

Form dùng chung nằm ở `app/dashboard/invoices/invoice-form.tsx`; nút "+ Tạo hóa đơn", liên kết "Sửa" và nút "Xóa" nằm trên `app/dashboard/invoices/page.tsx`.

Schema Zod dùng `z.coerce.number().int().positive()` cho `customerId` (vì `customers.id` là **INTEGER**, không phải uuid), `z.coerce.number().positive()` cho `amount` và `z.enum(["pending", "paid"])` cho `status`. Nếu dữ liệu sai, Zod ném lỗi và dừng ở màn hình lỗi — đây là giới hạn hiện tại của bài (chưa hiển thị lỗi inline trong form).

## Tự kiểm tra

1. Vào `/dashboard/invoices` → "+ Tạo hóa đơn" → điền form → danh sách có dòng mới theo ngày hôm nay. Trên Neon SQL Editor chạy:

```sql
SELECT * FROM invoices ORDER BY date DESC LIMIT 1;
```

2. Chọn "Sửa" một dòng → form hiện đúng giá trị cũ → lưu → dòng đó đổi, tổng số dòng không tăng.
3. Chọn "Xóa" một dòng → dòng biến mất, URL vẫn là `/dashboard/invoices`. Chạy `SELECT COUNT(*) FROM invoices;` trước và sau để thấy giảm đúng 1.
4. Thử để trống khách hàng hoặc nhập số tiền âm → Zod từ chối, không có bản ghi sai được lưu.
