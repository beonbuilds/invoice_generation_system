import { Plus, Trash2 } from "lucide-react";
import React from "react";
import Field from "./Field.jsx";

export default function InvoiceForm({ invoice, errors, onChange, onPartyChange, onItemChange, onAddItem, onRemoveItem }) {
  return (
    <section className="workspace-panel form-panel" aria-label="Invoice form">
      <div className="panel-heading">
        <div>
          <p>Invoice Builder</p>
          <h1>Create invoice</h1>
        </div>
      </div>

      <div className="form-section">
        <h2>Biller Details</h2>
        <div className="field-grid">
          <Field label="Name" value={invoice.biller.name} error={errors["biller.name"]} onChange={(event) => onPartyChange("biller", "name", event.target.value)} />
          <Field label="Email" type="email" value={invoice.biller.email} error={errors["biller.email"]} onChange={(event) => onPartyChange("biller", "email", event.target.value)} />
          <Field label="Contact number" value={invoice.biller.contactNumber} error={errors["biller.contactNumber"]} onChange={(event) => onPartyChange("biller", "contactNumber", event.target.value)} />
          <Field label="Address" as="textarea" value={invoice.biller.address} error={errors["biller.address"]} onChange={(event) => onPartyChange("biller", "address", event.target.value)} />
        </div>
      </div>

      <div className="form-section">
        <h2>Client Details</h2>
        <div className="field-grid">
          <Field label="Client name" value={invoice.client.name} error={errors["client.name"]} onChange={(event) => onPartyChange("client", "name", event.target.value)} />
          <Field label="Client email" type="email" value={invoice.client.email} error={errors["client.email"]} onChange={(event) => onPartyChange("client", "email", event.target.value)} />
          <Field label="Client address" as="textarea" value={invoice.client.address} error={errors["client.address"]} onChange={(event) => onPartyChange("client", "address", event.target.value)} />
        </div>
      </div>

      <div className="form-section">
        <h2>Invoice Metadata</h2>
        <div className="field-grid three-columns">
          <Field label="Invoice number" value={invoice.invoiceNumber} error={errors.invoiceNumber} onChange={(event) => onChange("invoiceNumber", event.target.value)} />
          <Field label="Issue date" type="date" value={invoice.issueDate} error={errors.issueDate} onChange={(event) => onChange("issueDate", event.target.value)} />
          <Field label="Due date" type="date" value={invoice.dueDate} error={errors.dueDate} onChange={(event) => onChange("dueDate", event.target.value)} />
        </div>
      </div>

      <div className="form-section">
        <div className="section-heading">
          <h2>Line Items</h2>
          <button className="icon-button add-button" type="button" onClick={onAddItem} title="Add line item" aria-label="Add line item">
            <Plus size={18} />
          </button>
        </div>

        <div className="line-items">
          {invoice.items.map((item, index) => (
            <div className="line-item" key={item.id || index}>
              <Field label="Description" value={item.description} error={errors[`items.${index}.description`]} onChange={(event) => onItemChange(index, "description", event.target.value)} />
              <Field label="Qty" type="number" min="0" step="1" value={item.quantity} error={errors[`items.${index}.quantity`]} onChange={(event) => onItemChange(index, "quantity", event.target.value)} />
              <Field label="Unit price" type="number" min="0" step="0.01" value={item.unitPrice} error={errors[`items.${index}.unitPrice`]} onChange={(event) => onItemChange(index, "unitPrice", event.target.value)} />
              <button className="icon-button remove-button" type="button" onClick={() => onRemoveItem(index)} title="Remove line item" aria-label="Remove line item">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          {errors.items ? <p className="form-error">{errors.items}</p> : null}
        </div>
      </div>

      <div className="form-section">
        <h2>Tax, Discount & Notes</h2>
        <div className="field-grid three-columns">
          <Field label="Tax %" type="number" min="0" step="0.01" value={invoice.taxRate} error={errors.taxRate} onChange={(event) => onChange("taxRate", event.target.value)} />
          <Field label="Discount %" type="number" min="0" step="0.01" value={invoice.discountRate} error={errors.discountRate} onChange={(event) => onChange("discountRate", event.target.value)} />
          <Field label="Payment terms / notes" as="textarea" value={invoice.notes} onChange={(event) => onChange("notes", event.target.value)} />
        </div>
      </div>
    </section>
  );
}
