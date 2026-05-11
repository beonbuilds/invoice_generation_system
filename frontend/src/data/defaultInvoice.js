import { createId } from "../utils/id.js";

export function createDefaultInvoice() {
  const issueDate = new Date();
  const dueDate = new Date();
  dueDate.setDate(issueDate.getDate() + 14);

  return {
    invoiceNumber: `INV-${issueDate.getFullYear()}-${String(Date.now()).slice(-5)}`,
    issueDate: formatDate(issueDate),
    dueDate: formatDate(dueDate),
    biller: {
      name: "",
      address: "",
      email: "",
      contactNumber: "",
    },
    client: {
      name: "",
      address: "",
      email: "",
    },
    items: [{ id: createId(), description: "", quantity: 1, unitPrice: 0 }],
    taxRate: 0,
    discountRate: 0,
    notes: "",
  };
}

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}
