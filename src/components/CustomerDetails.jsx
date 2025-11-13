const CustomerDetails = ({ details, onChange }) => (
  <section className="rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur">
    <h2 className="text-lg font-semibold text-slate-800">Client Details</h2>
    <p className="mb-4 text-sm text-slate-500">
      Capture essential information for the appointment and billing record.
    </p>
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Client Name
        </label>
        <input
          type="text"
          value={details.name}
          onChange={(event) => onChange({ ...details, name: event.target.value })}
          placeholder="e.g. Priya Patel"
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Phone Number
        </label>
        <input
          type="tel"
          value={details.phone}
          onChange={(event) => onChange({ ...details, phone: event.target.value })}
          placeholder="e.g. 98765 43210"
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Service Expert
        </label>
        <input
          type="text"
          value={details.stylist}
          onChange={(event) => onChange({ ...details, stylist: event.target.value })}
          placeholder="Assigned beautician / stylist"
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Visit Purpose
        </label>
        <input
          type="text"
          value={details.visitType}
          onChange={(event) =>
            onChange({ ...details, visitType: event.target.value })
          }
          placeholder="e.g. Bridal Trial, Regular Grooming"
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
        />
      </div>
      <div className="sm:col-span-2 flex flex-col gap-1">
        <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Notes
        </label>
        <textarea
          value={details.notes}
          onChange={(event) => onChange({ ...details, notes: event.target.value })}
          rows={3}
          placeholder="Special requests, allergies, preferred products, etc."
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
        />
      </div>
    </div>
  </section>
)

export default CustomerDetails

