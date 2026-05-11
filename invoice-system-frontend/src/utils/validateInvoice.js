const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInvoice(invoice) {
  const errors = {};

  requireText(invoice.biller.name, "biller.name", "Biller name is required.", errors);
  requireText(invoice.biller.address, "biller.address", "Biller address is required.", errors);
  requireEmail(invoice.biller.email, "biller.email", "Enter a valid biller email.", errors);
  requireText(invoice.biller.contactNumber, "biller.contactNumber", "Biller contact number is required.", errors);
  requireText(invoice.client.name, "client.name", "Client name is required.", errors);
  requireText(invoice.client.address, "client.address", "Client address is required.", errors);
  requireEmail(invoice.client.email, "client.email", "Enter a valid client email.", errors);
  requireText(invoice.invoiceNumber, "invoiceNumber", "Invoice number is required.", errors);
  requireText(invoice.issueDate, "issueDate", "Issue date is required.", errors);
  requireText(invoice.dueDate, "dueDate", "Due date is required.", errors);

  if (invoice.issueDate && invoice.dueDate && invoice.dueDate < invoice.issueDate) {
    errors.dueDate = "Due date must be the same as or later than the issue date.";
  }

  validatePercentage(invoice.taxRate, "taxRate", "Tax must be between 0 and 100.", errors);
  validatePercentage(invoice.discountRate, "discountRate", "Discount must be between 0 and 100.", errors);

  invoice.items.forEach((item, index) => {
    if (!String(item.description || "").trim()) {
      errors[`items.${index}.description`] = "Description is required.";
    }

    validateAmount(item.quantity, `items.${index}.quantity`, "Quantity must be 0 or greater.", errors);
    validateAmount(item.unitPrice, `items.${index}.unitPrice`, "Unit price must be 0 or greater.", errors);
  });

  if (invoice.items.length === 0) {
    errors.items = "At least one line item is required.";
  }

  return errors;
}

function requireText(value, key, message, errors) {
  if (!String(value || "").trim()) {
    errors[key] = message;
  }
}

function requireEmail(value, key, message, errors) {
  if (!String(value || "").trim() || !emailPattern.test(value)) {
    errors[key] = message;
  }
}

function validateAmount(value, key, message, errors) {
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) {
    errors[key] = message;
  }
}

function validatePercentage(value, key, message, errors) {
  const number = Number(value || 0);
  if (!Number.isFinite(number) || number < 0 || number > 100) {
    errors[key] = message;
  }
}
