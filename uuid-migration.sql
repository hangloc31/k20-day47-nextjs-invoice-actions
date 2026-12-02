-- Chạy trong Neon SQL Editor SAU khi đã chạy db.sql (schema/dữ liệu mẫu buổi 46).
-- Các dòng invoice mẫu có id INTEGER cũ sẽ được cấp UUID mới; không có bảng nào
-- tham chiếu tới invoices.id nên việc đổi kiểu này không ảnh hưởng dữ liệu khác.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

ALTER TABLE invoices ALTER COLUMN id DROP DEFAULT;
ALTER TABLE invoices ALTER COLUMN id TYPE UUID USING uuid_generate_v4();
ALTER TABLE invoices ALTER COLUMN id SET DEFAULT uuid_generate_v4();
