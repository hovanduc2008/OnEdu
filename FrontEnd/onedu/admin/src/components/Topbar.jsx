import { useAuthStore } from "../store/authStore";

export default function Topbar() {
  const { user, logout } = useAuthStore();

  return (
    <header className="bg-white shadow flex justify-between items-center px-6 py-3">
      <h1 className="text-lg font-semibold text-gray-700">Dashboard</h1>
      <div className="flex items-center gap-4">
        <span>{user?.username || "Admin"}</span>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
