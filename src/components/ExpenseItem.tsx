// src/components/ExpenseItem.tsx
import React from "react";
import { Expense, LocalService } from "../localService";

interface Props {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

const ExpenseItem: React.FC<Props> = ({ expense, onEdit, onDelete }) => {
  const email = LocalService.getCurrentUserEmail();
  const categoryName = (() => {
    if (!email) return expense.category;
    const cats = LocalService.getCategories(email);
    const found = cats.find((c) => c.id === expense.category);
    return found ? found.name : expense.category || "Khác";
  })();

  return (
    <div className="flex justify-between items-center p-4 bg-gray-100 rounded-md shadow-sm mb-2">
      <div>
        <p className="text-lg font-medium">{expense.description || categoryName}</p>
        <p className="text-sm text-gray-500">{categoryName} • {new Date(expense.date).toLocaleString()}</p>
      </div>
      <div className="flex items-center gap-3">
        <p className={`text-lg font-bold ${expense.type === "income" ? "text-green-500" : "text-red-500"}`}>
          {expense.type === "income" ? "+" : "-"}${expense.amount}
        </p>
        <button onClick={()=>onEdit(expense)} className="px-2 py-1 bg-yellow-300 rounded">Edit</button>
        <button onClick={()=>onDelete(expense.id)} className="px-2 py-1 bg-red-400 text-white rounded">Delete</button>
      </div>
    </div>
  );
};

export default ExpenseItem;
