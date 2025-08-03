import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./UserForm.css";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    username: "",
    password: "",
    confirmPassword: "",
    roles: "customer"      // Thêm trường roles ở đây luôn, giá trị mặc định là 'customer'
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError("Email không đúng định dạng!");
      return false;
    }
    const phoneRegex = /^0\d{9}$/;
    if (!phoneRegex.test(form.phone)) {
      setError("Số điện thoại phải đủ 10 số và bắt đầu bằng 0!");
      return false;
    }
    if (form.password.length < 6) {
      setError("Mật khẩu phải từ 6 ký tự trở lên!");
      return false;
    }
    if (form.password !== form.confirmPassword) {
      setError("Mật khẩu xác nhận không khớp!");
      return false;
    }
    return true;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      // Gửi lên cả trường roles (dù backend nhận hay không)
      const res = await axios.post("http://localhost/PHPAPI/api/user/create.php", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        username: form.username,
        password: form.password,
        roles: form.roles
      });
      if (res.data.success) {
        setSuccess("Đăng ký thành công! Chuyển sang đăng nhập...");
        setForm({
          name: "",
          email: "",
          phone: "",
          username: "",
          password: "",
          confirmPassword: "",
          roles: "customer"  // reset lại roles
        });
        setTimeout(() => navigate("/"), 1800); // Tự động chuyển về trang chủ
      } else {
        setError(res.data.message || "Đăng ký thất bại!");
      }
    } catch (err) {
      setError("Lỗi kết nối server!");
    }
    setLoading(false);
  };

  return (
    <div className="form-container">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Đăng ký</h2>
        {/* Trường ẩn roles */}
        <input type="hidden" name="roles" value={form.roles} />
        <input
          type="text"
          name="name"
          placeholder="Họ tên"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Số điện thoại"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="username"
          placeholder="Tên đăng nhập"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Mật khẩu (tối thiểu 6 ký tự)"
          value={form.password}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Xác nhận mật khẩu"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Đang đăng ký..." : "Đăng ký"}
        </button>
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        <div className="form-footer">
          Đã có tài khoản? <Link to="/dang-nhap">Đăng nhập</Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
