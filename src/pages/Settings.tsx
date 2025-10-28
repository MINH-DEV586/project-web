// src/pages/Settings.tsx
import React, { useEffect, useState } from "react";
import { LocalService } from "../localService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

const Settings: React.FC = () => {
  const navigate = useNavigate();
  
  const [amount, setAmount] = useState("");
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  });
  const [currentBudget, setCurrentBudget] = useState<number | null>(null);

  useEffect(() => {
    const email = LocalService.getCurrentUserEmail();
    if (!email) {
      navigate("/login");
      return;
    }
    const budget = LocalService.getBudgetForMonth(email, month);
    setCurrentBudget(budget);
  }, [month]); // ✅ Không còn navigate ở đây

  const handleSave = () => {
    const email = LocalService.getCurrentUserEmail();
    if (!email) return;

    const value = parseFloat(amount);
    if (Number.isNaN(value) || value < 0) {
      toast.error("Nhập số tiền hợp lệ!");
      return;
    }

    LocalService.setBudgetForMonth(email, value, month);
    setCurrentBudget(value);
    toast.success("Lưu định mức thành công!");
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-indigo-700">
        Định mức chi tiêu
      </h1>

      <div className="space-y-4 bg-white p-5 rounded-lg shadow">
        <div>
          <label className="block mb-1 font-medium">Chọn tháng</label>
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="w-full px-3 py-2 border rounded focus:ring focus:ring-indigo-300"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Định mức (USD)</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder={
              currentBudget !== null ? `${currentBudget}` : "Chưa đặt định mức"
            }
            className="w-full px-3 py-2 border rounded focus:ring focus:ring-indigo-300"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
          >
            Lưu
          </button>
          <button
            onClick={() => setAmount("")}
            className="px-5 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="mt-6 bg-gray-50 p-4 rounded-lg shadow-sm">
        <h2 className="text-lg font-semibold">Thông tin hiện tại</h2>
        <p className="mt-2 text-gray-700">
          Định mức tháng {month}:{" "}
          <span className="font-bold text-indigo-600">
            {currentBudget !== null ? `$${currentBudget}` : "Chưa đặt"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Settings;
