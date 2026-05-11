import { RotateCcw, Save } from "lucide-react";
import React from "react";
import { useEffect, useMemo, useState } from "react";
import InvoiceForm from "./components/InvoiceForm.jsx";
import InvoicePreview from "./components/InvoicePreview.jsx";
import SavedInvoices from "./components/SavedInvoices.jsx";
import { createDefaultInvoice } from "./data/defaultInvoice.js";
import { clearDraft, loadDraft, useLocalDraft } from "./hooks/useLocalDraft.js";
import { deleteInvoice, fetchInvoices, saveInvoice } from "./services/invoiceApi.js";
import { calculateTotals } from "./utils/calculateTotals.js";
import { createId } from "./utils/id.js";
import { validateInvoice } from "./utils/validateInvoice.js";

export default function App() {
  const [invoice, setInvoice] = useState(() => loadDraft(createDefaultInvoice()));
  const [savedInvoices, setSavedInvoices] = useState([]);
  const [savedInvoicesError, setSavedInvoicesError] = useState("");
  const [status, setStatus] = useState("");
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const totals = useMemo(() => calculateTotals(invoice), [invoice]);
  const errors = useMemo(() => validateInvoice(invoice), [invoice]);

  useLocalDraft(invoice);

  useEffect(() => {
    refreshSavedInvoices();
  }, []);

  function updateField(field, value) {
    setInvoice((current) => ({ ...current, [field]: value }));
  }

  function updateParty(party, field, value) {
    setInvoice((current) => ({
      ...current,
      [party]: {
        ...current[party],
        [field]: value,
      },
    }));
  }

  function updateItem(index, field, value) {
    setInvoice((current) => ({
      ...current,
      items: current.items.map((item, itemIndex) => (itemIndex === index ? { ...item, [field]: value } : item)),
    }));
  }

  function addItem() {
    setInvoice((current) => ({
      ...current,
      items: [...current.items, { id: createId(), description: "", quantity: 1, unitPrice: 0 }],
    }));
  }

  function removeItem(index) {
    setInvoice((current) => ({
      ...current,
      items: current.items.filter((_, itemIndex) => itemIndex !== index),
    }));
  }

  async function handleSave() {
    setSubmitAttempted(true);

    if (Object.keys(errors).length > 0) {
      setStatus("Please fix the highlighted fields before saving.");
      return;
    }

    try {
      await saveInvoice({ ...invoice, totals });
      await refreshSavedInvoices();
      setStatus("Invoice saved successfully.");
    } catch (error) {
      setStatus(error.message);
    }
  }

  function handleLoad(savedInvoice) {
    setInvoice({
      ...savedInvoice,
      items: savedInvoice.items.map((item) => ({ ...item, id: item._id || createId() })),
    });
    setSubmitAttempted(false);
    setStatus("Saved invoice loaded.");
  }

  async function handleDelete(id) {
    try {
      await deleteInvoice(id);
      await refreshSavedInvoices();
      setStatus("Invoice deleted.");
    } catch (error) {
      setStatus(error.message);
    }
  }

  function handleReset() {
    const blankInvoice = createDefaultInvoice();
    clearDraft();
    setInvoice(blankInvoice);
    setSubmitAttempted(false);
    setStatus("New invoice draft started.");
  }

  function handlePrint() {
    window.print();
  }

  async function refreshSavedInvoices() {
    try {
      setSavedInvoices(await fetchInvoices());
      setSavedInvoicesError("");
    } catch {
      setSavedInvoices([]);
      setSavedInvoicesError("Could not load saved invoices. Check that the backend is running on port 4000.");
    }
  }

  const visibleErrors = submitAttempted ? errors : {};

  return (
    <main className="app-shell">
      <div className="top-bar no-print">
        <div>
          <p>Invoice Generation System</p>
          <h1>Professional invoices, built live</h1>
        </div>
        <div className="action-row">
          <button className="secondary-button" type="button" onClick={handleReset}>
            <RotateCcw size={18} />
            New
          </button>
          <button className="primary-button" type="button" onClick={handleSave}>
            <Save size={18} />
            Save Draft
          </button>
        </div>
      </div>

      {status ? <div className="status-message no-print">{status}</div> : null}

      <div className="main-grid">
        <div className="left-column no-print">
          <SavedInvoices invoices={savedInvoices} fetchError={savedInvoicesError} onLoad={handleLoad} onDelete={handleDelete} />
          <InvoiceForm
            invoice={invoice}
            errors={visibleErrors}
            onChange={updateField}
            onPartyChange={updateParty}
            onItemChange={updateItem}
            onAddItem={addItem}
            onRemoveItem={removeItem}
          />
        </div>
        <InvoicePreview invoice={invoice} totals={totals} onPrint={handlePrint} />
      </div>
    </main>
  );
}
