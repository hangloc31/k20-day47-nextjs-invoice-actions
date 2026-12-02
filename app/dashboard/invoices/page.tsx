import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { deleteInvoice } from "@/app/actions";
import { fetchFilteredInvoices, fetchTotalPages } from "@/app/data";
import { formatCurrency, formatDate } from "@/app/lib/format";
import StatusBadge from "../status-badge";
import Search from "./search";
import Pagination from "./pagination";

type SearchParams = Promise<{ search?: string; page?: string }>;

async function Results({ searchParams }: { searchParams: SearchParams }) {
  await connection();
  const params = await searchParams;
  const search = params.search ?? "";
  const page = Math.max(1, Number(params.page) || 1);

  const [invoices, totalPages] = await Promise.all([
    fetchFilteredInvoices(search, page),
    fetchTotalPages(search),
  ]);

  if (invoices.length === 0) {
    return (
      <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <p className="font-medium text-slate-700">Không tìm thấy hóa đơn nào</p>
        <p className="mt-1 text-sm text-slate-500">
          Thử một từ khóa khác hoặc xóa ô tìm kiếm.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Khách hàng</th>
              <th className="px-4 py-3 text-right font-medium">Số tiền</th>
              <th className="px-4 py-3 font-medium">Trạng thái</th>
              <th className="px-4 py-3 font-medium">Ngày</th>
              <th className="px-4 py-3 font-medium">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.map((i) => (
              <tr key={i.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-500">{i.id}</td>
                <td className="px-4 py-3 font-medium">{i.name}</td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {formatCurrency(i.amount)}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={i.status} />
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {formatDate(i.date)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-4">
                    <Link
                      className="text-sm font-medium text-slate-700 underline"
                      href={`/dashboard/invoices/${i.id}/edit`}
                    >
                      Sửa
                    </Link>
                    <form action={deleteInvoice.bind(null, String(i.id))}>
                      <button
                        type="submit"
                        className="text-sm font-medium text-red-600 underline"
                      >
                        Xóa
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination totalPages={totalPages} currentPage={page} search={search} />
    </>
  );
}

function Skeleton() {
  return (
    <div className="mt-4 space-y-px overflow-hidden rounded-xl border border-slate-200 bg-white">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-12 animate-pulse bg-slate-100/60" />
      ))}
    </div>
  );
}

export default function Page({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Invoices</h1>
          <p className="text-slate-500">Tìm kiếm và duyệt hóa đơn</p>
        </div>
        <Link
          href="/dashboard/invoices/create"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          + Tạo hóa đơn
        </Link>
      </div>
      <Suspense>
        <Search />
      </Suspense>
      <Suspense fallback={<Skeleton />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </>
  );
}
