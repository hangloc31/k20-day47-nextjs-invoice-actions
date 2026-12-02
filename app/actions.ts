"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { sql } from "@/app/lib/db";

const invoiceSchema = z.object({
  // customers.id trong dữ liệu mẫu buổi 46 là INTEGER, không phải uuid.
  customerId: z.coerce.number().int().positive(),
  amount: z.coerce.number().positive(),
  status: z.enum(["pending", "paid"]),
});

export async function createInvoice(formData: FormData) {
  const { customerId, amount, status } = invoiceSchema.parse({
    customerId: formData.get("customerId"),
    amount: formData.get("amount"),
    status: formData.get("status"),
  });

  const date = new Date().toISOString().slice(0, 10);

  // Không truyền id: cột invoices.id có DEFAULT uuid_generate_v4().
  await sql`
    INSERT INTO invoices (customer_id, amount, status, date)
    VALUES (${customerId}, ${amount}, ${status}, ${date})`;

  revalidatePath("/dashboard/invoices");
  redirect("/dashboard/invoices");
}

export async function updateInvoice(id: string, formData: FormData) {
  const { customerId, amount, status } = invoiceSchema.parse({
    customerId: formData.get("customerId"),
    amount: formData.get("amount"),
    status: formData.get("status"),
  });

  await sql`
    UPDATE invoices
    SET customer_id = ${customerId}, amount = ${amount}, status = ${status}
    WHERE id = ${id}::uuid`;

  revalidatePath("/dashboard/invoices");
  redirect("/dashboard/invoices");
}

export async function deleteInvoice(id: string) {
  await sql`DELETE FROM invoices WHERE id = ${id}::uuid`;
  revalidatePath("/dashboard/invoices");
}
