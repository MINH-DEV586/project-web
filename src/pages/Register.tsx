import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LocalService } from "../localService";

const Register: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const users = LocalService.getUsers();

    if (users.find((u) => u.email === email)) {
      alert("Email này đã được đăng ký!");
      return;
    }

    const newUser = { email, password };
    LocalService.saveUsers([...users, newUser]);
    LocalService.setCurrentUserEmail(email);

    alert("Đăng ký thành công!");
    navigate("/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-400 to-blue-500">
      <form
        onSubmit={handleRegister}
        className="p-8 bg-white shadow-lg rounded-lg max-w-sm w-full"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Đăng ký
        </h1>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 transition duration-200"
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
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 transition duration-200"
            placeholder="Nhập mật khẩu"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition duration-200 font-semibold"
        >
          Đăng ký
        </button>

        <p className="mt-4 text-sm text-gray-500 text-center">
          Đã có tài khoản?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-green-600 cursor-pointer hover:underline"
          >
            Đăng nhập
          </span>
        </p>
      </form>
    </div>
  );
};

export default Register;
