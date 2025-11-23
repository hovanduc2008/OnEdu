import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Dashboard from "../pages/Dashboard";
// import Users from "../pages/Users";
// import Courses from "../pages/Courses";
// import Categories from "../pages/Categories";
// import Settings from "../pages/Settings";
import Login from "../pages/Auth/Login";
import NotFound from "../pages/NotFound";

export default function AdminRoutes() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        {/* <Route path="/" element={<Dashboard />} />
        <Route path="/users" element={<Users />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/settings" element={<Settings />} /> */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
