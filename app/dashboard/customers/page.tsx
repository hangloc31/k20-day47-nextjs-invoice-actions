import { Suspense } from "react";
import { connection } from "next/server";
import { fetchCustomers } from "@/app/data";
import Avatar from "../avatar";

async function List() {
  await connection();
  const customers = await fetchCustomers();
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {customers.map((c) => (
        <li
          key={c.name}
          className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <Avatar name={c.name} />
          <span className="font-medium">{c.name}</span>
        </li>
      ))}
    </ul>
  );
}

function Skeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-[74px] animate-pulse rounded-xl bg-slate-100" />
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <h1 className="text-2xl font-bold">Customers</h1>
      <p className="mb-6 text-slate-500">Danh sách khách hàng</p>
      <Suspense fallback={<Skeleton />}>
        <List />
      </Suspense>
    </>
  );
}
