import React from "react";
import { Outlet, Link } from "react-router-dom";

export default function AuthLayout () {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        {/* Logo hoặc tiêu đề */}
        <div className="text-center mb-6">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            OnEdu Admin
          </Link>
          <p className="text-gray-500 mt-2 text-sm">
            Đăng nhập để quản lý hệ thống
          </p>
        </div>

        {/* Nội dung form con (Login, Register...) */}
        <Outlet />

        {/* Footer nhỏ */}
        <div className="text-center mt-6 text-sm text-gray-400">
          © {new Date().getFullYear()} OnEdu. All rights reserved.
        </div>
      </div>
    </div>
  );
}
