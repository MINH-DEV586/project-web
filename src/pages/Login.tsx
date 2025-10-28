import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Lấy danh sách user đã đăng ký (từ localStorage)
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // ✅ Tìm user có email và password trùng khớp
    const user = users.find(
      (u: any) => u.email === email && u.password === password
    );

    if (user) {
      // ✅ Lưu token giả định
      localStorage.setItem("token", "fake-token-" + Date.now());
      localStorage.setItem("currentUser", JSON.stringify(user));

      alert("Đăng nhập thành công!");
      navigate("/dashboard");
    } else {
      alert("Sai email hoặc mật khẩu!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 to-purple-500">
      <form
        onSubmit={handleLogin}
        className="p-8 bg-white shadow-lg rounded-lg max-w-sm w-full"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Đăng nhập
        </h1>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm"
            placeholder="Nhập email"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Mật khẩu
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm"
            placeholder="Nhập mật khẩu"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Đăng nhập
        </button>

        <p className="mt-4 text-sm text-gray-500 text-center">
          Chưa có tài khoản?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-indigo-600 cursor-pointer hover:underline"
          >
            Đăng ký
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
