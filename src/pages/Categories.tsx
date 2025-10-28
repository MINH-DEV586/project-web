// src/pages/Categories.tsx
import React, { useEffect, useState } from "react";
import { LocalService } from "../localService";
import { useNavigate } from "react-router-dom";
import ConfirmModal from "../components/ConfirmModal";
import EditModal from "../components/EditModal";

const Categories: React.FC = () => {
  const [name, setName] = useState("");
  const [cats, setCats] = useState<any[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const navigate = useNavigate();

  const load = () => {
    const email = LocalService.getCurrentUserEmail();
    if (!email) return navigate("/login");
    setCats(LocalService.getCategories(email));
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = () => {
    const email = LocalService.getCurrentUserEmail();
    if (!email) return;
    if (!name.trim()) return;
    LocalService.addCategory(email, name.trim());
    setName("");
    load();
  };

  const confirmDelete = () => {
    if (!deleteId) return;
    const email = LocalService.getCurrentUserEmail();
    if (!email) return;
    LocalService.deleteCategory(email, deleteId);
    setDeleteId(null);
    load();
  };

  const confirmEdit = () => {
    if (!editId || !editName.trim()) return;
    const email = LocalService.getCurrentUserEmail();
    if (!email) return;
    LocalService.updateCategory(email, editId, editName.trim());
    setEditId(null);
    setEditName("");
    load();
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Quản lý danh mục</h1>

      {/* Thêm danh mục */}
      <div className="flex gap-2 mb-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tên danh mục..."
          className="px-3 py-2 border rounded w-60"
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-indigo-600 text-white rounded"
        >
          + Thêm
        </button>
      </div>

      {/* Danh sách */}
      <div className="space-y-2">
        {cats.map((c) => (
          <div
            key={c.id}
            className="p-3 bg-white rounded shadow flex justify-between items-center"
          >
            <span className="font-medium">{c.name}</span>
            <div className="flex gap-2">
              <button
                className="px-3 py-1 bg-yellow-400 rounded"
                onClick={() => {
                  setEditId(c.id);
                  setEditName(c.name);
                }}
              >
                Sửa
              </button>
              <button
                className="px-3 py-1 bg-red-500 text-white rounded"
                onClick={() => setDeleteId(c.id)}
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
        {cats.length === 0 && (
          <p className="text-gray-500 italic">Không có danh mục nào.</p>
        )}
      </div>

      {/* Modal xác nhận xóa */}
      <ConfirmModal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        title="Xóa danh mục"
        message="Xóa danh mục sẽ không xóa giao dịch liên quan. Bạn có chắc không?"
      />

      {/* Modal sửa tên danh mục */}
      <EditModal
        open={!!editId}
        title="Sửa danh mục"
        value={editName}
        onChange={setEditName}
        onClose={() => setEditId(null)}
        onConfirm={confirmEdit}
      />
    </div>
  );
};

export default Categories;
