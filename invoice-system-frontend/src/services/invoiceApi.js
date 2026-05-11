const API_URL = import.meta.env.VITE_API_URL || "/api";

export async function fetchInvoices() {
  const response = await fetch(`${API_URL}/invoices`);
  return handleResponse(response);
}

export async function saveInvoice(invoice) {
  const response = await fetch(`${API_URL}/invoices`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(stripClientOnlyFields(invoice)),
  });

  return handleResponse(response);
}

export async function deleteInvoice(id) {
  const response = await fetch(`${API_URL}/invoices/${id}`, {
    method: "DELETE",
  });

  if (response.status === 204) {
    return true;
  }

  return handleResponse(response);
}

async function handleResponse(response) {
  if (!response.ok) {
    const responseText = await response.text();
    let error;

    try {
      error = JSON.parse(responseText);
    } catch {
      error = null;
    }

    throw new Error(error?.errors?.join(" ") || error?.message || responseText || `Request failed with status ${response.status}.`);
  }

  return response.json();
}

function stripClientOnlyFields(invoice) {
  return {
    ...invoice,
    items: invoice.items.map(({ description, quantity, unitPrice }) => ({
      description,
      quantity,
      unitPrice,
    })),
  };
}
