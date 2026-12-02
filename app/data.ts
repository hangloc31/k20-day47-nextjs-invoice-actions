import { z } from "zod";
import { sql } from "@/app/lib/db";

const limit = 5;

export async function fetchLatestInvoices() {
  return sql`
    SELECT invoices.id, customers.name, invoices.amount, invoices.status,
           invoices.date::text AS date
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    ORDER BY invoices.date DESC, invoices.id DESC
    LIMIT 5;`;
}

export async function fetchFilteredInvoices(search: string, page: number) {
  const offset = (page - 1) * limit;
  return sql`
    SELECT invoices.id, customers.name, invoices.amount, invoices.status,
           invoices.date::text AS date
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE customers.name ILIKE ${`%${search}%`}
    ORDER BY invoices.date DESC, invoices.id DESC
    LIMIT ${limit} OFFSET ${offset};`;
}

export async function fetchTotalPages(search: string) {
  const data =
    await sql`SELECT COUNT(*) AS total FROM invoices JOIN customers ON invoices.customer_id = customers.id WHERE customers.name ILIKE ${`%${search}%`};`;
  const totalInvoices = Number(data[0].total);
  return Math.ceil(totalInvoices / limit);
}

export async function fetchCustomers() {
  return sql`SELECT id, name FROM customers ORDER BY id;`;
}

export async function fetchInvoiceById(id: string) {
  // invoices.id là UUID (khác với customers.id là INTEGER).
  if (!z.uuid().safeParse(id).success) return [];
  return sql`
    SELECT invoices.id, invoices.customer_id, invoices.amount, invoices.status,
           invoices.date::text AS date
    FROM invoices
    WHERE invoices.id = ${id}::uuid;`;
}
