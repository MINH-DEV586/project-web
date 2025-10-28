

export async function getTransactions(token: string) {
  const res = await fetch("http://localhost:5000/api/transactions", {
    headers: { Authorization: `Bearer ${token}` }
  });
  return await res.json();
}

export async function createTransaction(token: string, data: any) {
  const res = await fetch("http://localhost:5000/api/transactions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return await res.json();
}

export async function updateTransaction(token: string, id: string, data: any) {
  const res = await fetch(`http://localhost:5000/api/transactions/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return await res.json();
}

export async function deleteTransaction(token: string, id: string) {
  const res = await fetch(`http://localhost:5000/api/transactions/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  return await res.json();
}
