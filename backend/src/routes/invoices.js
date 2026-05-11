import express from "express";
import { calculateTotals } from "../utils/calculateTotals.js";
import { validateInvoice } from "../utils/validateInvoice.js";

export function invoiceRoutes(repository) {
  const router = express.Router();

  router.get("/", async (_request, response, next) => {
    try {
      response.json(await repository.list());
    } catch (error) {
      next(error);
    }
  });

  router.get("/:id", async (request, response, next) => {
    try {
      const invoice = await repository.get(request.params.id);
      if (!invoice) {
        return response.status(404).json({ message: "Invoice not found." });
      }

      response.json(invoice);
    } catch (error) {
      next(error);
    }
  });

  router.post("/", async (request, response, next) => {
    try {
      const invoice = normalizeInvoice(request.body);
      const errors = validateInvoice(invoice);

      if (errors.length > 0) {
        return response.status(400).json({ message: "Invoice validation failed.", errors });
      }

      const savedInvoice = await repository.save(invoice);
      response.status(201).json(savedInvoice);
    } catch (error) {
      next(error);
    }
  });

  router.delete("/:id", async (request, response, next) => {
    try {
      const removedInvoice = await repository.remove(request.params.id);
      if (!removedInvoice) {
        return response.status(404).json({ message: "Invoice not found." });
      }

      response.status(204).send();
    } catch (error) {
      next(error);
    }
  });

  return router;
}

function normalizeInvoice(invoice) {
  const items = (invoice.items || []).map((item) => ({
    description: String(item.description || "").trim(),
    quantity: Number(item.quantity) || 0,
    unitPrice: Number(item.unitPrice) || 0,
  }));

  const taxRate = Number(invoice.taxRate) || 0;
  const discountRate = Number(invoice.discountRate) || 0;

  return {
    invoiceNumber: String(invoice.invoiceNumber || "").trim(),
    issueDate: invoice.issueDate,
    dueDate: invoice.dueDate,
    biller: normalizeParty(invoice.biller, true),
    client: normalizeParty(invoice.client, false),
    items,
    taxRate,
    discountRate,
    notes: String(invoice.notes || "").trim(),
    totals: calculateTotals(items, taxRate, discountRate),
  };
}

function normalizeParty(party = {}, includeContact) {
  return {
    name: String(party.name || "").trim(),
    address: String(party.address || "").trim(),
    email: String(party.email || "").trim().toLowerCase(),
    ...(includeContact ? { contactNumber: String(party.contactNumber || "").trim() } : {}),
  };
}
