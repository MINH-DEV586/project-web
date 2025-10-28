import React from "react";

interface Props {
  open: boolean;
  title: string;
  value: string;
  onChange: (v: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}

const EditModal: React.FC<Props> = ({
  open,
  title,
  value,
  onChange,
  onClose,
  onConfirm,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl w-96 animate-fade">
        <h2 className="text-xl font-semibold mb-3">{title}</h2>

        <input
          className="w-full p-2 border rounded mb-4"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Nhập tên mới"
          autoFocus
        />

        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 rounded bg-gray-200"
            onClick={onClose}
          >
            Hủy
          </button>

          <button
            className="px-4 py-2 rounded bg-indigo-600 text-white"
            onClick={onConfirm}
          >
            Lưu
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditModal;
