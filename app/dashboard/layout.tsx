import { Suspense } from "react";
import NavLinks from "./nav-links";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="border-b border-slate-200 bg-white p-3 md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0 md:border-b-0 md:border-r md:p-4">
        <div className="mb-3 flex items-center gap-2 px-2 md:mb-6">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
            K
          </span>
          <span className="font-semibold">K20 Dashboard</span>
        </div>
        <Suspense fallback={<p className="px-2 text-sm text-slate-500">Đang tải…</p>}>
          <NavLinks />
        </Suspense>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
