import Link from "next/link";

export default function Pagination({
  totalPages,
  currentPage,
  search,
}: {
  totalPages: number;
  currentPage: number;
  search: string;
}) {
  const href = (p: number) => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    params.set("page", String(p));
    return `/dashboard/invoices?${params.toString()}`;
  };

  const base =
    "flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm";
  const idle = `${base} border-slate-200 bg-white text-slate-700 hover:bg-slate-100`;
  const disabled = `${base} border-slate-200 bg-slate-50 text-slate-300`;

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-slate-500">
        Trang {currentPage} / {totalPages}
      </p>
      <div className="flex items-center gap-1">
        {currentPage > 1 ? (
          <Link href={href(currentPage - 1)} className={idle}>
            ← Trước
          </Link>
        ) : (
          <span className={disabled}>← Trước</span>
        )}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <Link
            key={p}
            href={href(p)}
            aria-current={p === currentPage ? "page" : undefined}
            className={
              p === currentPage
                ? `${base} border-blue-600 bg-blue-600 font-medium text-white`
                : idle
            }
          >
            {p}
          </Link>
        ))}
        {currentPage < totalPages ? (
          <Link href={href(currentPage + 1)} className={idle}>
            Sau →
          </Link>
        ) : (
          <span className={disabled}>Sau →</span>
        )}
      </div>
    </div>
  );
}
