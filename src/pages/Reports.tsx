// src/pages/Reports.tsx
import React, { useEffect, useState } from "react";
import { LocalService } from "../localService";
import { useNavigate } from "react-router-dom";

const Reports: React.FC = () => {
  const [month, setMonth] = useState(()=> {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
  });
  const [year, setYear] = useState(()=> new Date().getFullYear());
  const [summary, setSummary] = useState<any>(null);
  const [yearly, setYearly] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(()=>{
    const email = LocalService.getCurrentUserEmail();
    if(!email) { navigate("/login"); return; }
    compute();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month, year]);

  const compute = () => {
    const email = LocalService.getCurrentUserEmail();
    if(!email) return;
    const mm = month;
    const s = LocalService.summaryByCategoryForMonth(email, mm);
    setSummary(s);
    setYearly(LocalService.yearlySummary(email, Number(year)));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Báo cáo</h1>

      <div className="mb-6">
        <label className="block mb-2">Chọn tháng để xem báo cáo</label>
        <input type="month" value={month} onChange={(e)=>setMonth(e.target.value)} className="px-3 py-2 border rounded"/>
      </div>

      <div className="mb-6">
        <h2 className="font-semibold">Tổng hợp theo danh mục ({month})</h2>
        {summary ? (
          <div className="mt-2 bg-white p-4 rounded shadow">
            <p className="mb-2">Tổng chi: ${summary.totalAmount}</p>
            <div>
              {Object.entries(summary.totals).map(([cat, amt]: any) => (
                <div key={cat} className="flex justify-between py-1">
                  <div>{cat}</div>
                  <div>${amt}</div>
                </div>
              ))}
            </div>
          </div>
        ) : <p>Không có dữ liệu.</p>}
      </div>

      <div>
        <h2 className="font-semibold mb-2">Thống kê theo năm</h2>
        <div className="mb-3">
          <label>Chọn năm</label>
          <input type="number" value={year} onChange={(e)=>setYear(Number(e.target.value))} className="ml-2 px-2 py-1 border rounded w-28" />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="grid grid-cols-4 gap-2 font-semibold border-b pb-2">
            <div>Tháng</div><div>Đã chi</div><div>Ngân sách</div><div>Vượt</div>
          </div>
          {yearly.map(y => (
            <div key={y.month} className="grid grid-cols-4 gap-2 py-2 border-b">
              <div>{y.month}</div>
              <div>${y.totalSpent}</div>
              <div>{y.budget !== null ? `$${y.budget}` : "Chưa đặt"}</div>
              <div>${y.over}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;
