import { useMemo, useState } from "react"

const ServiceCatalog = ({ categories, onAddService }) => {
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredServices = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase()
    return categories.flatMap((category) => {
      if (activeCategory !== "all" && category.id !== activeCategory) {
        return []
      }
      return category.services
        .filter((service) =>
          normalized.length === 0
            ? true
            : service.name.toLowerCase().includes(normalized),
        )
        .map((service) => ({ ...service, category: category.label }))
    })
  }, [categories, activeCategory, searchTerm])

  return (
    <section className="rounded-2xl border border-slate-200 bg-white/40 p-6 shadow-sm backdrop-blur-md">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Service Catalog</h2>
          <p className="text-sm text-slate-500">
            Browse and add services to the client bill.
          </p>
        </div>
        <input
          type="search"
          placeholder="Search services..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-inner transition focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200 sm:w-64"
        />
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
            activeCategory === "all"
              ? "border-transparent bg-rose-500 text-white shadow"
              : "border-slate-200 bg-white text-slate-600 hover:border-rose-200 hover:text-rose-500"
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setActiveCategory(category.id)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              activeCategory === category.id
                ? "border-transparent bg-rose-500 text-white shadow"
                : "border-slate-200 bg-white text-slate-600 hover:border-rose-200 hover:text-rose-500"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filteredServices.length === 0 ? (
          <p className="col-span-full rounded-xl border border-dashed border-rose-200 bg-rose-50 px-4 py-6 text-center text-sm text-rose-500">
            No services found. Try adjusting your filters.
          </p>
        ) : (
          filteredServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-rose-400">
                  {service.category}
                </p>
                <h3 className="mt-1 text-base font-semibold text-slate-800">
                  {service.name}
                </h3>
                <div className="mt-2 flex items-center justify-between text-sm text-slate-500">
                  <span>{service.duration} mins</span>
                  <span className="font-semibold text-rose-500">
                    ₹{service.price.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onAddService(service)}
                className="mt-4 inline-flex items-center justify-center rounded-xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-400"
              >
                Add to Bill
              </button>
            </article>
          ))
        )}
      </div>
    </section>
  )
}

export default ServiceCatalog

