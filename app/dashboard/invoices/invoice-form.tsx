type Customer = { id: number; name: string };

type Invoice = {
  customer_id: number;
  amount: number;
  status: string;
};

type FormAction = (formData: FormData) => void | Promise<void>;

const fieldClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-slate-500";
const labelClass = "block text-sm font-medium text-slate-700";

export default function InvoiceForm({
  customers,
  invoice,
  action,
  submitLabel,
}: {
  customers: Customer[];
  invoice?: Invoice;
  action: FormAction;
  submitLabel: string;
}) {
  return (
    <form action={action} className="mt-6 max-w-lg space-y-5">
      <div className="space-y-2">
        <label className={labelClass} htmlFor="customerId">
          Khách hàng
        </label>
        <select
          id="customerId"
          name="customerId"
          className={fieldClass}
          defaultValue={invoice?.customer_id ?? ""}
          required
        >
          <option value="" disabled>
            Chọn khách hàng
          </option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className={labelClass} htmlFor="amount">
          Số tiền (VNĐ)
        </label>
        <input
          id="amount"
          name="amount"
          type="number"
          min="1"
          step="1"
          className={fieldClass}
          defaultValue={invoice?.amount ?? ""}
          placeholder="Ví dụ: 150000"
          required
        />
      </div>

      <div className="space-y-2">
        <label className={labelClass} htmlFor="status">
          Trạng thái
        </label>
        <select
          id="status"
          name="status"
          className={fieldClass}
          defaultValue={invoice?.status ?? "pending"}
          required
        >
          <option value="pending">pending</option>
          <option value="paid">paid</option>
        </select>
      </div>

      <button
        type="submit"
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
      >
        {submitLabel}
      </button>
    </form>
  );
}
