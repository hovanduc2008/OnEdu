import { Link, useLocation } from "react-router-dom";

const menu = [
  { name: "Dashboard", path: "/" },
  { name: "Users", path: "/users" },
  { name: "Courses", path: "/courses" },
  { name: "Settings", path: "/settings" },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white shadow-md p-4">
      <h2 className="text-2xl font-bold mb-6 text-blue-600">OnEdu Admin</h2>
      <nav className="flex flex-col space-y-2">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`p-2 rounded-md ${
              location.pathname === item.path
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
