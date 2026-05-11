import { useEffect } from "react";

const DRAFT_KEY = "invoice-generator-draft";

export function loadDraft(fallbackInvoice) {
  try {
    const draft = localStorage.getItem(DRAFT_KEY);
    return draft ? JSON.parse(draft) : fallbackInvoice;
  } catch {
    return fallbackInvoice;
  }
}

export function useLocalDraft(invoice) {
  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(invoice));
  }, [invoice]);
}

export function clearDraft() {
  localStorage.removeItem(DRAFT_KEY);
}
