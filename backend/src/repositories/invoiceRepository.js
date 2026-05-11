import Invoice from "../models/Invoice.js";

const invoices = new Map();

export function createInvoiceRepository(useDatabase) {
  if (useDatabase) {
    return {
      async list() {
        return Invoice.find().sort({ updatedAt: -1 }).lean();
      },
      async get(id) {
        return Invoice.findById(id).lean();
      },
      async save(invoice) {
        const existing = await Invoice.findOne({ invoiceNumber: invoice.invoiceNumber });
        if (existing) {
          Object.assign(existing, invoice);
          return existing.save();
        }

        return Invoice.create(invoice);
      },
      async remove(id) {
        return Invoice.findByIdAndDelete(id);
      },
    };
  }

  return {
    async list() {
      return [...invoices.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    },
    async get(id) {
      return invoices.get(id) || null;
    },
    async save(invoice) {
      const now = new Date().toISOString();
      const existing = [...invoices.values()].find((entry) => entry.invoiceNumber === invoice.invoiceNumber);
      const id = existing?._id || crypto.randomUUID();
      const savedInvoice = {
        ...invoice,
        _id: id,
        createdAt: existing?.createdAt || now,
        updatedAt: now,
      };

      invoices.set(id, savedInvoice);
      return savedInvoice;
    },
    async remove(id) {
      const existing = invoices.get(id);
      invoices.delete(id);
      return existing;
    },
  };
}
