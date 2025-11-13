const paymentModes = ["Cash", "UPI", "Credit Card", "Debit Card", "Wallet"]

const BillingSummary = ({
  items,
  billingConfig,
  totals,
  onUpdateBillingConfig,
  onGenerateInvoice,
  disableGenerate,
}) => {
  const setBilling = (changes) =>
    onUpdateBillingConfig({ ...billingConfig, ...changes })

  return (
    <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white/80 via-white/90 to-rose-50/70 p-6 shadow-lg backdrop-blur">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Billing Summary
          </h2>
          <p className="text-sm text-slate-500">
            Adjust discounts, taxes and payment details for this invoice.
          </p>
        </div>
        <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-600">
          {items.length} services
        </span>
      </div>

      <div className="mt-6 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Discount Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setBilling({ discountType: "percent" })}
                className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                  billingConfig.discountType === "percent"
                    ? "border-transparent bg-rose-500 text-white shadow"
                    : "border-slate-200 bg-white text-slate-600 hover:border-rose-200 hover:text-rose-500"
                }`}
              >
                Percentage
              </button>
              <button
                type="button"
                onClick={() => setBilling({ discountType: "flat" })}
                className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                  billingConfig.discountType === "flat"
                    ? "border-transparent bg-rose-500 text-white shadow"
                    : "border-slate-200 bg-white text-slate-600 hover:border-rose-200 hover:text-rose-500"
                }`}
              >
                Flat
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Discount Value
            </label>
            <input
              type="number"
              min={0}
              max={billingConfig.discountType === "percent" ? 100 : undefined}
              value={billingConfig.discountValue}
              onChange={(event) =>
                setBilling({ discountValue: Number(event.target.value) })
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              GST / Tax %
            </label>
            <input
              type="number"
              min={0}
              max={28}
              value={billingConfig.taxRate}
              onChange={(event) =>
                setBilling({ taxRate: Number(event.target.value) })
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Advance Paid
            </label>
            <input
              type="number"
              min={0}
              value={billingConfig.advancePaid ?? 0}
              onChange={(event) =>
                setBilling({ advancePaid: Number(event.target.value) })
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Payment Mode
            </label>
            <select
              value={billingConfig.paymentMode}
              onChange={(event) =>
                setBilling({ paymentMode: event.target.value })
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
            >
              {paymentModes.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Payment Status
            </label>
            <select
              value={billingConfig.paymentStatus}
              onChange={(event) =>
                setBilling({ paymentStatus: event.target.value })
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
            >
              <option value="unpaid">Unpaid</option>
              <option value="partial">Partial</option>
              <option value="paid">Paid</option>
            </select>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-inner">
          <dl className="space-y-3 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <dt>Subtotal</dt>
              <dd className="font-semibold text-slate-800">
                ₹{totals.subtotal.toLocaleString("en-IN")}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>
                Discount{" "}
                {billingConfig.discountType === "percent"
                  ? `(${billingConfig.discountValue}%)`
                  : ""}
              </dt>
              <dd className="font-semibold text-rose-500">
                -₹{totals.discountValue.toLocaleString("en-IN")}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Taxable Amount</dt>
              <dd className="font-semibold text-slate-800">
                ₹{totals.taxable.toLocaleString("en-IN")}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Tax ({billingConfig.taxRate}%)</dt>
              <dd className="font-semibold text-slate-800">
                ₹{totals.taxAmount.toLocaleString("en-IN")}
              </dd>
            </div>
            <div className="flex items-center justify-between text-base font-semibold text-slate-900">
              <dt>Grand Total</dt>
              <dd>₹{totals.grandTotal.toLocaleString("en-IN")}</dd>
            </div>
            <div className="flex items-center justify-between text-sm">
              <dt>Advance Paid</dt>
              <dd className="font-semibold text-emerald-600">
                ₹{(billingConfig.advancePaid ?? 0).toLocaleString("en-IN")}
              </dd>
            </div>
            <div className="flex items-center justify-between text-base font-semibold">
              <dt>Balance Due</dt>
              <dd className="text-rose-600">
                ₹{totals.balanceDue.toLocaleString("en-IN")}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <button
        type="button"
        disabled={disableGenerate}
        onClick={() => onGenerateInvoice(totals)}
        className="mt-6 w-full rounded-2xl bg-gradient-to-r from-rose-500 to-rose-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-rose-600 hover:to-rose-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-400 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Generate Invoice
      </button>
    </section>
  )
}

export default BillingSummary

