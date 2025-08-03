import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./UserForm.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Vui lòng nhập đầy đủ email và mật khẩu!");
      return;
    }
    try {
      const res = await axios.post("http://localhost/PHPAPI/api/user/login.php", {
        email: form.email,
        password: form.password
      });

      if (res.data.success && res.data.user) {
        setSuccess("Đăng nhập thành công!");
        localStorage.setItem("user", JSON.stringify(res.data.user));
        // Điều hướng dựa vào roles
        if (res.data.user.roles === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }

        // Có thể lưu user info vào localStorage hoặc context nếu cần
        // localStorage.setItem("user", JSON.stringify(res.data.user));
      } else {
        setError(res.data.message || "Sai email hoặc mật khẩu!");
      }
    } catch (err) {
      setError("Lỗi kết nối server!");
    }
  };

  return (
    <div className="form-container">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Đăng nhập</h2>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          autoComplete="username"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Mật khẩu"
          value={form.password}
          onChange={handleChange}
          autoComplete="current-password"
          required
        />
        <button type="submit">Đăng nhập</button>
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        <div className="form-footer">
          Chưa có tài khoản? <Link to="/dang-ky">Đăng ký ngay</Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
