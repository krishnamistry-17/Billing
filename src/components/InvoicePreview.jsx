const InvoicePreview = ({ customer, items, totals, billingConfig }) => {
  if (items.length === 0) {
    return null
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Invoice Preview</h2>
          <p className="text-sm text-slate-500">
            Share with the client or print for physical records.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center justify-center rounded-xl border border-rose-300 px-4 py-2 text-xs font-semibold text-rose-500 transition hover:bg-rose-50"
        >
          Print Invoice
        </button>
      </div>
      <div className="mt-4 grid gap-4 text-sm text-slate-600 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Client
          </p>
          <p className="font-semibold text-slate-800">
            {customer.name || "Walk-in Client"}
          </p>
          {customer.phone && <p>{customer.phone}</p>}
          {customer.visitType && <p>{customer.visitType}</p>}
        </div>
        <div className="sm:text-right">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Service Expert
          </p>
          <p className="font-semibold text-slate-800">
            {customer.stylist || "Not assigned"}
          </p>
          <p className="text-xs text-slate-500">
            Payment: {billingConfig.paymentMode} · Status:{" "}
            {billingConfig.paymentStatus.toUpperCase()}
          </p>
        </div>
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
        <table className="min-w-full text-sm">
          <thead className="bg-rose-50 text-xs uppercase tracking-wide text-rose-500">
            <tr>
              <th className="px-4 py-2 text-left">Service</th>
              <th className="px-4 py-2 text-right">Qty</th>
              <th className="px-4 py-2 text-right">Price</th>
              <th className="px-4 py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="bg-white text-slate-700">
            {items.map((item) => (
              <tr key={item.id} className="border-b border-slate-100">
                <td className="px-4 py-3">
                  <div className="font-semibold text-slate-800">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {item.duration} mins · {item.category}
                  </div>
                </td>
                <td className="px-4 py-3 text-right">{item.quantity}</td>
                <td className="px-4 py-3 text-right">
                  ₹{item.price.toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3 text-right font-semibold text-slate-800">
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 space-y-2 text-sm text-slate-600">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span className="font-semibold text-slate-800">
            ₹{totals.subtotal.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>Discount</span>
          <span className="font-semibold text-rose-500">
            -₹{totals.discountValue.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>Tax ({billingConfig.taxRate}%)</span>
          <span className="font-semibold text-slate-800">
            ₹{totals.taxAmount.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="flex items-center justify-between text-base font-semibold text-slate-900">
          <span>Grand Total</span>
          <span>₹{totals.grandTotal.toLocaleString("en-IN")}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Advance Paid</span>
          <span className="font-semibold text-emerald-600">
            ₹{(billingConfig.advancePaid ?? 0).toLocaleString("en-IN")}
          </span>
        </div>
        <div className="flex items-center justify-between text-base font-semibold text-rose-600">
          <span>Balance Due</span>
          <span>₹{totals.balanceDue.toLocaleString("en-IN")}</span>
        </div>
      </div>
      {customer.notes && (
        <p className="mt-4 rounded-xl bg-rose-50/80 p-4 text-xs text-rose-500">
          Notes: {customer.notes}
        </p>
      )}
    </section>
  )
}

export default InvoicePreview

