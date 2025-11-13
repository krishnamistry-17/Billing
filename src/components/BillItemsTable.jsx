const BillItemsTable = ({
  items,
  onUpdateQuantity,
  onUpdatePrice,
  onRemoveItem,
}) => {
  if (items.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-rose-200 bg-rose-50/60 p-6 text-center text-sm text-rose-500">
        No services added yet. Add items from the catalog to build the invoice.
      </section>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full border-separate border-spacing-y-2 bg-slate-50/60 p-4">
        <thead>
          <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
            <th className="px-4 py-2">Service</th>
            <th className="px-4 py-2 text-right">Duration</th>
            <th className="px-4 py-2 text-right">Qty</th>
            <th className="px-4 py-2 text-right">Price</th>
            <th className="px-4 py-2 text-right">Line Total</th>
            <th className="px-4 py-2 text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={item.id}
              className="rounded-2xl bg-white text-sm text-slate-700 shadow-sm"
            >
              <td className="rounded-l-2xl px-4 py-3">
                <div className="font-semibold text-slate-800">{item.name}</div>
                <div className="text-xs text-slate-500">{item.category}</div>
              </td>
              <td className="px-4 py-3 text-right text-xs text-slate-500">
                {item.duration} mins
              </td>
              <td className="px-4 py-3 text-right">
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(event) =>
                    onUpdateQuantity(item.id, Number(event.target.value))
                  }
                  className="w-16 rounded-lg border border-slate-200 bg-white px-2 py-1 text-right text-sm focus:border-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-200"
                />
              </td>
              <td className="px-4 py-3 text-right">
                <input
                  type="number"
                  min={0}
                  value={item.price}
                  onChange={(event) =>
                    onUpdatePrice(item.id, Number(event.target.value))
                  }
                  className="w-24 rounded-lg border border-slate-200 bg-white px-2 py-1 text-right text-sm focus:border-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-200"
                />
              </td>
              <td className="px-4 py-3 text-right font-semibold text-slate-800">
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </td>
              <td className="rounded-r-2xl px-4 py-3 text-right">
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id)}
                  className="text-xs font-semibold text-rose-500 transition hover:text-rose-600"
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default BillItemsTable

