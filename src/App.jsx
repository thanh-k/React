import { Navigate, Route, Routes } from "react-router-dom";
import SiteLayout from "./layouts/site";
import AdminLayout from "./layouts/admin";
import siteRoutes from "./routes/siteRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import Login from "./pages/frontend/user/login";
import Register from "./pages/frontend/user/register";

function App() {
  const isAdmin = true; // Ví dụ, bạn tự xử lý phân quyền

  return (
    <Routes>
      {/* Route riêng cho đăng nhập, đăng ký */}
      <Route path="/dang-nhap" element={<Login />} />
      <Route path="/dang-ky" element={<Register />} />

      {/* Route cho trang người dùng với layout chung */}
      <Route path="/*" element={<SiteLayout />}>
        {siteRoutes.map((route, index) => {
          const Page = route.element;
          return (
            <Route
              key={index}
              path={route.path}
              index={route.index}
              element={<Page />}
            />
          );
        })}
      </Route>

      {/* Route cho trang admin với layout admin */}
      <Route
        path="/admin/*"
        element={isAdmin ? <AdminLayout /> : <Navigate to="/login" />}
      >
        {adminRoutes.map((route, index) => {
          const AdminPage = route.element;
          return (
            <Route
              key={index}
              path={route.path}
              element={<AdminPage />}
            />
          );
        })}
      </Route>
    </Routes>
  );
}

export default App;
