export function calculateTotals(invoice) {
  const subtotal = invoice.items.reduce((sum, item) => {
    return sum + toNumber(item.quantity) * toNumber(item.unitPrice);
  }, 0);

  const discountAmount = subtotal * (toNumber(invoice.discountRate) / 100);
  const taxableAmount = Math.max(subtotal - discountAmount, 0);
  const taxAmount = taxableAmount * (toNumber(invoice.taxRate) / 100);
  const total = taxableAmount + taxAmount;

  return {
    subtotal,
    discountAmount,
    taxAmount,
    total,
  };
}

export function toCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(value) || 0);
}

function toNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}
