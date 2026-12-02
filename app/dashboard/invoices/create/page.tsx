import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { createInvoice } from "@/app/actions";
import { fetchCustomers } from "@/app/data";
import InvoiceForm from "../invoice-form";

async function CreateForm() {
  await connection();
  const customers = await fetchCustomers();
  return (
    <InvoiceForm
      customers={customers.map((customer) => ({
        id: Number(customer.id),
        name: String(customer.name),
      }))}
      action={createInvoice}
      submitLabel="Tạo hóa đơn"
    />
  );
}

export default function Page() {
  return (
    <>
      <h1 className="text-2xl font-bold">Tạo hóa đơn</h1>
      <p className="mb-2 text-slate-500">Nhập thông tin hóa đơn mới</p>
      <Link className="text-sm text-slate-600 underline" href="/dashboard/invoices">
        ← Quay lại danh sách
      </Link>
      <Suspense fallback={<p className="mt-6 text-sm text-slate-500">Đang tải…</p>}>
        <CreateForm />
      </Suspense>
    </>
  );
}
