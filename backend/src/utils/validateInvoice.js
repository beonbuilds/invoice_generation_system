const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInvoice(invoice) {
  const errors = [];

  requireText(invoice.invoiceNumber, "Invoice number", errors);
  requireText(invoice.issueDate, "Issue date", errors);
  requireText(invoice.dueDate, "Due date", errors);

  validateParty(invoice.biller, "Biller", true, errors);
  validateParty(invoice.client, "Client", false, errors);

  if (invoice.issueDate && invoice.dueDate && invoice.dueDate < invoice.issueDate) {
    errors.push("Due date must be the same as or later than the issue date.");
  }

  if (!Array.isArray(invoice.items) || invoice.items.length === 0) {
    errors.push("At least one line item is required.");
  } else {
    invoice.items.forEach((item, index) => {
      requireText(item.description, `Line item ${index + 1} description`, errors);
      validateNonNegativeNumber(item.quantity, `Line item ${index + 1} quantity`, errors);
      validateNonNegativeNumber(item.unitPrice, `Line item ${index + 1} unit price`, errors);
    });
  }

  validatePercentage(invoice.taxRate, "Tax", errors);
  validatePercentage(invoice.discountRate, "Discount", errors);

  return errors;
}

function validateParty(party = {}, label, includeContact, errors) {
  requireText(party.name, `${label} name`, errors);
  requireText(party.address, `${label} address`, errors);
  requireText(party.email, `${label} email`, errors);

  if (party.email && !emailPattern.test(party.email)) {
    errors.push(`${label} email must be valid.`);
  }

  if (includeContact) {
    requireText(party.contactNumber, `${label} contact number`, errors);
  }
}

function requireText(value, label, errors) {
  if (!String(value || "").trim()) {
    errors.push(`${label} is required.`);
  }
}

function validateNonNegativeNumber(value, label, errors) {
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) {
    errors.push(`${label} must be a number greater than or equal to 0.`);
  }
}

function validatePercentage(value, label, errors) {
  const number = Number(value || 0);
  if (!Number.isFinite(number) || number < 0 || number > 100) {
    errors.push(`${label} must be between 0 and 100 percent.`);
  }
}
