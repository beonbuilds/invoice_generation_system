import { FileText, Trash2 } from "lucide-react";
import React from "react";

export default function SavedInvoices({ invoices, fetchError, onLoad, onDelete }) {
  return (
    <aside className="saved-panel no-print" aria-label="Saved invoices">
      <div className="saved-heading">
        <FileText size={18} />
        <h2>Saved invoices</h2>
      </div>
      {fetchError ? (
        <p className="empty-state error-text">{fetchError}</p>
      ) : invoices.length === 0 ? (
        <p className="empty-state">No saved invoices yet. Complete the required fields and click Save Draft.</p>
      ) : (
        <div className="saved-list">
          {invoices.map((invoice) => (
            <div className="saved-item" key={invoice._id}>
              <button type="button" onClick={() => onLoad(invoice)}>
                <strong>{invoice.invoiceNumber}</strong>
                <span>{invoice.client?.name || "Unnamed client"}</span>
              </button>
              <button className="icon-button" type="button" onClick={() => onDelete(invoice._id)} title="Delete saved invoice" aria-label="Delete saved invoice">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}
