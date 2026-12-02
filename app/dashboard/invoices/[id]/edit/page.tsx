import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { updateInvoice } from "@/app/actions";
import { fetchCustomers, fetchInvoiceById } from "@/app/data";
import InvoiceForm from "../../invoice-form";

async function EditForm({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const [customers, rows] = await Promise.all([
    fetchCustomers(),
    fetchInvoiceById(id),
  ]);
  const invoice = rows[0];
  if (!invoice) notFound();

  return (
    <InvoiceForm
      customers={customers.map((customer) => ({
        id: Number(customer.id),
        name: String(customer.name),
      }))}
      invoice={{
        customer_id: Number(invoice.customer_id),
        amount: Number(invoice.amount),
        status: String(invoice.status),
      }}
      action={updateInvoice.bind(null, id)}
      submitLabel="Lưu thay đổi"
    />
  );
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <>
      <h1 className="text-2xl font-bold">Sửa hóa đơn</h1>
      <p className="mb-2 text-slate-500">Cập nhật thông tin hóa đơn</p>
      <Link className="text-sm text-slate-600 underline" href="/dashboard/invoices">
        ← Quay lại danh sách
      </Link>
      <Suspense fallback={<p className="mt-6 text-sm text-slate-500">Đang tải…</p>}>
        <EditForm params={params} />
      </Suspense>
    </>
  );
}
