export function calculateTotals(items = [], taxRate = 0, discountRate = 0) {
  const subtotal = items.reduce((sum, item) => {
    const quantity = Number(item.quantity) || 0;
    const unitPrice = Number(item.unitPrice) || 0;
    return sum + quantity * unitPrice;
  }, 0);

  const discountAmount = subtotal * ((Number(discountRate) || 0) / 100);
  const taxableAmount = Math.max(subtotal - discountAmount, 0);
  const taxAmount = taxableAmount * ((Number(taxRate) || 0) / 100);
  const total = taxableAmount + taxAmount;

  return {
    subtotal: roundCurrency(subtotal),
    discountAmount: roundCurrency(discountAmount),
    taxAmount: roundCurrency(taxAmount),
    total: roundCurrency(total),
  };
}

function roundCurrency(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}
