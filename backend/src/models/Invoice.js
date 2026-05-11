import mongoose from "mongoose";

const lineItemSchema = new mongoose.Schema(
  {
    description: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 0 },
    unitPrice: { type: Number, required: true, min: 0 },
  },
  { _id: true }
);

const partySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    contactNumber: { type: String, trim: true },
  },
  { _id: false }
);

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: { type: String, required: true, trim: true, unique: true },
    issueDate: { type: String, required: true },
    dueDate: { type: String, required: true },
    biller: { type: partySchema, required: true },
    client: { type: partySchema, required: true },
    items: {
      type: [lineItemSchema],
      validate: [(items) => items.length > 0, "At least one line item is required"],
    },
    taxRate: { type: Number, default: 0, min: 0, max: 100 },
    discountRate: { type: Number, default: 0, min: 0, max: 100 },
    notes: { type: String, default: "" },
    totals: {
      subtotal: { type: Number, default: 0 },
      taxAmount: { type: Number, default: 0 },
      discountAmount: { type: Number, default: 0 },
      total: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

export default mongoose.model("Invoice", invoiceSchema);
