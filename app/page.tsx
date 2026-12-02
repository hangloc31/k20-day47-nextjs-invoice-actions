import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 py-16 text-center">
        <span className="mb-4 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
          Next.js + Neon PostgreSQL
        </span>
        <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
          K20 - Next.js Neon Dashboard
        </h1>
        <p className="mb-8 max-w-2xl text-lg text-slate-600">
          Ứng dụng quản lý hóa đơn và khách hàng sử dụng Next.js và Neon
          PostgreSQL.
        </p>

        <Link
          href="/dashboard"
          className="mb-12 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-blue-700"
        >
          Vào Dashboard
          <span aria-hidden>→</span>
        </Link>

        <Image
          src="/slide-2.png"
          alt="Dashboard introduction"
          width={960}
          height={540}
          className="h-auto w-full rounded-2xl border border-slate-200 shadow-xl"
          priority
        />
      </div>
    </main>
  );
}
