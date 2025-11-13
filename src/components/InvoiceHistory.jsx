const InvoiceHistory = ({ invoices, onSelectInvoice, onDeleteInvoice }) => {
  if (invoices.length === 0) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white/60 p-6 text-sm text-slate-500">
        No invoices saved yet. Once you generate invoice it will appear here for
        quick recall.
      </section>
    )
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Saved Invoices</h2>
          <p className="text-sm text-slate-500">
            Quickly reopen recent bills for repeat clients.
          </p>
        </div>
        <span className="text-xs font-semibold uppercase tracking-wide text-rose-500">
          {invoices.length} records
        </span>
      </div>
      <div className="space-y-3">
        {invoices.map((invoice) => (
          <article
            key={invoice.id}
            className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-inner transition hover:border-rose-200 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-rose-400">
                {invoice.invoiceNumber}
              </p>
              <p className="font-semibold text-slate-800">
                {invoice.customer.name || "Walk-in Client"}
              </p>
              <p className="text-xs text-slate-500">
                {new Date(invoice.createdAt).toLocaleString("en-IN", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  Total
                </p>
                <p className="font-semibold text-slate-800">
                  ₹{invoice.totals.grandTotal.toLocaleString("en-IN")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectInvoice(invoice)}
                className="rounded-xl border border-rose-300 px-3 py-1.5 text-xs font-semibold text-rose-500 transition hover:bg-rose-50"
              >
                Load
              </button>
              <button
                type="button"
                onClick={() => onDeleteInvoice(invoice.id)}
                className="rounded-xl border border-transparent px-3 py-1.5 text-xs font-semibold text-slate-400 transition hover:text-rose-500"
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default InvoiceHistory

