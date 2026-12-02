import { Suspense } from "react";
import { connection } from "next/server";
import { sql } from "@/app/lib/db";

async function DbStatusContent() {
  // Đánh dấu đây là dữ liệu runtime động để tránh lỗi prerender
  await connection();

  const [timeAndDbRes, customersRes, invoicesRes] = await Promise.all([
    sql`
      SELECT
        NOW() AS current_time,
        current_database() AS database_name;
    `,
    sql`
      SELECT COUNT(*) AS total
      FROM customers;
    `,
    sql`
      SELECT COUNT(*) AS total
      FROM invoices;
    `,
  ]);

  const payload = {
    connection: "SUCCESS",
    database: timeAndDbRes[0]?.database_name ?? null,
    currentTime: timeAndDbRes[0]?.current_time ?? null,
    totalCustomers: Number(customersRes[0]?.total ?? 0),
    totalInvoices: Number(invoicesRes[0]?.total ?? 0),
  };

  return (
    <pre className="rounded-lg bg-gray-100 p-5 text-blue-500">
      {JSON.stringify(payload, null, 2)}
    </pre>
  );
}

export default function DbCheckPage() {
  return (
    <main className="p-10">
      <h1 className="mb-5 text-2xl font-bold">Neon Database Connection</h1>

      <Suspense
        fallback={
          <pre className="rounded-lg bg-gray-100 p-5 text-gray-500">
            Checking Neon database connection...
          </pre>
        }
      >
        <DbStatusContent />
      </Suspense>
    </main>
  );
}
