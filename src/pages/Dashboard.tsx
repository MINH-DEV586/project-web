import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseItem from "../components/ExpenseItem";
import ConfirmModal from "../components/ConfirmModal";
import moment from "moment";

const Dashboard: React.FC = () => {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [editing, setEditing] = useState<any | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ✅ Load dữ liệu khi vào trang
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    loadTransactions();
  }, [navigate]);

  // ✅ Lấy danh sách từ localStorage
  const loadTransactions = () => {
    const saved = localStorage.getItem("transactions");
    if (saved) {
      setExpenses(JSON.parse(saved));
    } else {
      setExpenses([]);
    }
  };

  // ✅ Lưu vào localStorage
  const saveTransactions = (list: any[]) => {
    localStorage.setItem("transactions", JSON.stringify(list));
    setExpenses(list);
  };

  // ✅ Thêm giao dịch
  const handleAdd = (expense: any) => {
    const newItem = {
      id: Date.now().toString(),
      ...expense,
    };
    const updated = [...expenses, newItem];
    saveTransactions(updated);
  };

  // ✅ Sửa giao dịch
  const handleUpdate = (updatedExpense: any) => {
    const updated = expenses.map((ex) =>
      ex.id === updatedExpense.id ? updatedExpense : ex
    );
    saveTransactions(updated);
    setEditing(null);
  };

  // ✅ Nhấn nút sửa
  const handleEditClick = (item: any) => {
    setEditing(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ✅ Xóa giao dịch
  const confirmDelete = () => {
    if (!deleteId) return;
    const updated = expenses.filter((ex) => ex.id !== deleteId);
    saveTransactions(updated);
    setDeleteId(null);
  };

  // ✅ Lọc theo loại
  const filtered =
    filterCategory === "all"
      ? expenses
      : expenses.filter((e) => e.category === filterCategory);

  // ✅ Nhóm theo ngày
  const groupByDate = (list: any[]) => {
    const g: Record<string, any[]> = {};
    list.forEach((ex) => {
      const d = moment(ex.date).format("DD-MM-YYYY");
      if (!g[d]) g[d] = [];
      g[d].push(ex);
    });
    return g;
  };

  const grouped = groupByDate(filtered);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard (LocalStorage)</h1>

      <ExpenseForm
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        editItem={editing}
      />

      {/* Bộ lọc danh mục */}
      <div className="flex items-center gap-4 my-6">
        <label className="font-medium">Lọc theo loại giao dịch:</label>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-3 py-2 border rounded"
        >
          <option value="all">Tất cả</option>
          <option value="income">Thu nhập</option>
          <option value="expense">Chi tiêu</option>
        </select>
      </div>

      {/* Danh sách giao dịch */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-3">Giao dịch</h2>

        {Object.entries(grouped)
          .sort(([a], [b]) => moment(b, "DD-MM-YYYY").valueOf() - moment(a, "DD-MM-YYYY").valueOf())
          .map(([date, items]) => (
            <div key={date} className="mb-4">
              <h3 className="text-lg font-semibold mb-2">{date}</h3>
              {items.map((ex: any) => (
                <ExpenseItem
                  key={ex.id}
                  expense={ex}
                  onEdit={handleEditClick}
                  onDelete={() => setDeleteId(ex.id)}
                />
              ))}
            </div>
          ))}

        {expenses.length === 0 && (
          <p className="text-gray-500 mt-4">Chưa có giao dịch nào.</p>
        )}
      </div>

      {/* Modal xác nhận xóa */}
      {deleteId && (
        <ConfirmModal
          open={!!deleteId}
          message="Bạn có chắc muốn xóa giao dịch này?"
          onConfirm={confirmDelete}
          onClose={() => setDeleteId(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;
