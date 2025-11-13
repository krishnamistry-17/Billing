import { useMemo, useState } from "react"
import BillingSummary from "./components/BillingSummary.jsx"
import BillItemsTable from "./components/BillItemsTable.jsx"
import CustomerDetails from "./components/CustomerDetails.jsx"
import InvoiceHistory from "./components/InvoiceHistory.jsx"
import InvoicePreview from "./components/InvoicePreview.jsx"
import ServiceCatalog from "./components/ServiceCatalog.jsx"
import { serviceCategories } from "./data/services.js"
import { useLocalStorage } from "./hooks/useLocalStorage.js"

const initialCustomer = {
  name: "",
  phone: "",
  stylist: "",
  visitType: "",
  notes: "",
}

const initialBillingConfig = {
  discountType: "percent",
  discountValue: 0,
  taxRate: 18,
  paymentMode: "Cash",
  paymentStatus: "unpaid",
  advancePaid: 0,
}

const calculateTotals = (items, billingConfig) => {
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  const discountValueRaw =
    billingConfig.discountType === "percent"
      ? (subtotal * billingConfig.discountValue) / 100
      : billingConfig.discountValue

  const discountValue = Math.min(discountValueRaw, subtotal)

  const taxable = Math.max(subtotal - discountValue, 0)
  const taxAmount = (taxable * billingConfig.taxRate) / 100
  const grandTotal = taxable + taxAmount
  const balanceDue = Math.max(
    grandTotal - (billingConfig.advancePaid ?? 0),
    0,
  )

  return {
    subtotal,
    discountValue,
    taxable,
    taxAmount,
    grandTotal,
    balanceDue,
  }
}

const generateInvoiceNumber = (sequence) => {
  const date = new Date()
  const datePart = date
    .toLocaleDateString("en-GB")
    .split("/")
    .reverse()
    .join("")
  const seq = String(sequence).padStart(3, "0")
  return `SALON-${datePart}-${seq}`
}

function App() {
  const [selectedItems, setSelectedItems] = useState([])
  const [customerDetails, setCustomerDetails] = useState(initialCustomer)
  const [billingConfig, setBillingConfig] = useState(initialBillingConfig)
  const [toast, setToast] = useState("")
  const [invoices, setInvoices] = useLocalStorage("salon-invoices", [])

  const totals = useMemo(
    () => calculateTotals(selectedItems, billingConfig),
    [selectedItems, billingConfig],
  )

  const handleAddService = (service) => {
    setSelectedItems((previous) => {
      const existing = previous.find((item) => item.id === service.id)
      if (existing) {
        return previous.map((item) =>
          item.id === service.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [
        ...previous,
        {
          id: service.id,
          name: service.name,
          price: service.price,
          quantity: 1,
          duration: service.duration,
          category: service.category,
        },
      ]
    })
    setToast(`${service.name} added to bill`)
    setTimeout(() => setToast(""), 2500)
  }

  const handleUpdateQuantity = (id, quantity) => {
    const safeQuantity = Number.isFinite(quantity) && quantity > 0 ? quantity : 1
    setSelectedItems((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, quantity: safeQuantity } : item,
      ),
    )
  }

  const handleUpdatePrice = (id, price) => {
    const safePrice = Number.isFinite(price) && price >= 0 ? price : 0
    setSelectedItems((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, price: safePrice } : item,
      ),
    )
  }

  const handleRemoveItem = (id) => {
    setSelectedItems((previous) => previous.filter((item) => item.id !== id))
  }

  const handleGenerateInvoice = (currentTotals) => {
    if (selectedItems.length === 0) {
      setToast("Add at least one service before generating the invoice.")
      setTimeout(() => setToast(""), 2500)
      return
    }

    const invoiceId =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `invoice-${Date.now()}`

    const invoiceNumber = generateInvoiceNumber(invoices.length + 1)

    const invoiceRecord = {
      id: invoiceId,
      invoiceNumber,
      customer: customerDetails,
      items: selectedItems,
      billingConfig,
      totals: currentTotals,
      createdAt: new Date().toISOString(),
    }

    setInvoices((previous) => [invoiceRecord, ...previous].slice(0, 25))
    setToast(`Invoice ${invoiceNumber} saved`)
    setTimeout(() => setToast(""), 2500)
  }

  const handleSelectInvoice = (invoice) => {
    setCustomerDetails(invoice.customer)
    setBillingConfig(invoice.billingConfig)
    setSelectedItems(invoice.items)
    setToast(`Loaded ${invoice.invoiceNumber}`)
    setTimeout(() => setToast(""), 2500)
  }

  const handleDeleteInvoice = (invoiceId) => {
    setInvoices((previous) => previous.filter((invoice) => invoice.id !== invoiceId))
    setToast("Invoice removed")
    setTimeout(() => setToast(""), 2500)
  }

  const allowGenerate =
    selectedItems.length > 0 &&
    totals.grandTotal >= 0 &&
    billingConfig.discountValue >= 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-rose-100/60">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="rounded-3xl bg-white/80 p-8 shadow-lg backdrop-blur">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-md font-semibold uppercase tracking-[0.35em] text-rose-400">
               Anmol Beauty Salon
              </p>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Salon Billing & Appointment Manager
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-600">
                Create elegant invoices, capture client preferences and keep your
                boutique parlour organised with a single interface.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50/70 px-6 py-4 text-sm text-rose-600 shadow-inner">
              <span className="text-2xl font-semibold text-rose-500">
                ₹{totals.grandTotal.toLocaleString("en-IN")}
              </span>
              <div>
                <p className="text-xs uppercase tracking-wide text-rose-400">
                  Current Bill
                </p>
                <p className="font-semibold">
                  {selectedItems.length} service
                  {selectedItems.length === 1 ? "" : "s"}
                </p>
              </div>
            </div>
          </div>
        </header>

        {toast && (
          <div className="fixed left-1/2 top-6 z-50 -translate-x-1/2 transform">
            <div className="rounded-full border border-rose-200 bg-white/90 px-6 py-3 text-sm font-medium text-rose-600 shadow-lg backdrop-blur">
              {toast}
            </div>
          </div>
        )}

        <main className="mt-10 space-y-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <ServiceCatalog
                categories={serviceCategories}
                onAddService={handleAddService}
              />

              <section className="rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-800">
                      Current Bill
                    </h2>
                    <p className="text-sm text-slate-500">
                      Adjust quantity or pricing if you have customised packages.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedItems([])
                      setBillingConfig(initialBillingConfig)
                      setCustomerDetails(initialCustomer)
                      setToast("Invoice workspace cleared")
                      setTimeout(() => setToast(""), 2500)
                    }}
                    className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500 transition hover:border-rose-200 hover:text-rose-500"
                  >
                    Reset
                  </button>
                </div>
                <BillItemsTable
                  items={selectedItems}
                  onUpdateQuantity={handleUpdateQuantity}
                  onUpdatePrice={handleUpdatePrice}
                  onRemoveItem={handleRemoveItem}
                />
              </section>
            </div>

            <div className="space-y-6">
              <CustomerDetails
                details={customerDetails}
                onChange={setCustomerDetails}
              />
              <BillingSummary
                items={selectedItems}
                billingConfig={billingConfig}
                totals={totals}
                onUpdateBillingConfig={setBillingConfig}
                onGenerateInvoice={handleGenerateInvoice}
                disableGenerate={!allowGenerate}
              />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <InvoicePreview
              customer={customerDetails}
              items={selectedItems}
              totals={totals}
              billingConfig={billingConfig}
            />
            <InvoiceHistory
              invoices={invoices}
              onSelectInvoice={handleSelectInvoice}
              onDeleteInvoice={handleDeleteInvoice}
            />
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
