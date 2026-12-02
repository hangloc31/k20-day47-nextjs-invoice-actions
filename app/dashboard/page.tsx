import { Suspense } from "react";
import { connection } from "next/server";
import { fetchLatestInvoices } from "@/app/data";
import { formatCurrency, formatDate } from "@/app/lib/format";
import Avatar from "./avatar";
import StatusBadge from "./status-badge";

async function Latest() {
  await connection();
  const invoices = await fetchLatestInvoices();
  return (
    <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white shadow-sm">
      {invoices.map((i) => (
        <li key={i.id} className="flex items-center gap-4 p-4">
          <Avatar name={i.name} />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{i.name}</p>
            <p className="text-sm text-slate-500">
              Hóa đơn #{i.id} · {formatDate(i.date)}
            </p>
          </div>
          <StatusBadge status={i.status} />
          <span className="w-28 text-right font-medium tabular-nums">
            {formatCurrency(i.amount)}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Skeleton() {
  return (
    <div className="space-y-px overflow-hidden rounded-xl border border-slate-200 bg-white">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-[73px] animate-pulse bg-slate-100/60" />
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mb-6 text-slate-500">5 hóa đơn mới nhất</p>
      <Suspense fallback={<Skeleton />}>
        <Latest />
      </Suspense>
    </>
  );
}
