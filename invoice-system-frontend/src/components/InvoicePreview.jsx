import { Printer } from "lucide-react";
import React from "react";
import { toCurrency } from "../utils/calculateTotals.js";

export default function InvoicePreview({ invoice, totals, onPrint }) {
  return (
    <section className="preview-shell" aria-label="Invoice preview">
      <div className="preview-toolbar no-print">
        <div>
          <p>Live Preview</p>
          <h2>{invoice.invoiceNumber || "Draft invoice"}</h2>
        </div>
        <button className="primary-button" type="button" onClick={onPrint}>
          <Printer size={18} />
          Print / Save PDF
        </button>
      </div>

      <article className="invoice-preview" id="invoice-preview">
        <header className="invoice-header">
          <div>
            <p className="eyebrow">Invoice</p>
            <h2>{invoice.invoiceNumber || "INV-DRAFT"}</h2>
          </div>
          <div className="invoice-dates">
            <p><span>Issue</span>{invoice.issueDate || "Not set"}</p>
            <p><span>Due</span>{invoice.dueDate || "Not set"}</p>
          </div>
        </header>

        <div className="party-grid">
          <PartyBlock label="From" party={invoice.biller} />
          <PartyBlock label="Bill To" party={invoice.client} />
        </div>

        <div className="preview-table-wrap">
          <table className="preview-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Qty</th>
                <th>Unit Price</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={item.id || index}>
                  <td>{item.description || "Line item description"}</td>
                  <td>{Number(item.quantity) || 0}</td>
                  <td>{toCurrency(item.unitPrice)}</td>
                  <td>{toCurrency((Number(item.quantity) || 0) * (Number(item.unitPrice) || 0))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="invoice-footer">
          <div className="notes-block">
            <h3>Notes / Terms</h3>
            <p>{invoice.notes || "Payment terms will appear here."}</p>
          </div>
          <div className="totals-card">
            <SummaryRow label="Subtotal" value={totals.subtotal} />
            <SummaryRow label={`Discount (${Number(invoice.discountRate) || 0}%)`} value={-totals.discountAmount} />
            <SummaryRow label={`Tax (${Number(invoice.taxRate) || 0}%)`} value={totals.taxAmount} />
            <div className="total-line">
              <span>Total</span>
              <strong>{toCurrency(totals.total)}</strong>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}

function PartyBlock({ label, party }) {
  return (
    <div className="party-block">
      <span>{label}</span>
      <h3>{party.name || "Name"}</h3>
      <p>{party.address || "Address"}</p>
      <p>{party.email || "email@example.com"}</p>
      {party.contactNumber ? <p>{party.contactNumber}</p> : null}
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="summary-row">
      <span>{label}</span>
      <strong>{toCurrency(value)}</strong>
    </div>
  );
}
