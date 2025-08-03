import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import UserService from "../../../services/UserService";

const Edit = () => {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [roles, setRoles] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    UserService.getById(id)
      .then(res => {
        const user = res.user || res.data || res;
        setName(user.name || "");
        setUsername(user.username || "");
        setRoles(user.roles || "");
        setEmail(user.email || "");
        setPhone(user.phone || "");
        setPassword("");
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("username", username);
    formData.append("roles", roles);
    formData.append("email", email);
    formData.append("phone", phone);
    if (password) formData.append("password", password);

    try {
      const res = await UserService.update(id, formData);
      if (res.success) {
        alert("Cập nhật thành viên thành công!");
        avigate('/admin/user');
      } else {
        alert("Cập nhật thất bại: " + (res.message || "Không rõ lỗi!"));
      }
    } catch (err) {
      alert("Cập nhật thất bại: " + err.response.data.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
      <h2>Chỉnh sửa Thành viên</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 18 }}>
          <label><b>Họ và tên</b></label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Username</b></label>
          <input type="text" value={username} onChange={e => setUsername(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: 18 }}>
        <label><b>Quyền</b></label>
        <select
          value={roles}
          onChange={e => setRoles(e.target.value)}
          required
          style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
        >
        <option value="admin">Admin</option>
        <option value="customer">Customer</option>
        </select>
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Email</b></label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Số điện thoại</b></label>
          <input type="text" value={phone} onChange={e => setPhone(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Mật khẩu (để trống nếu không đổi)</b></label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }} />
        </div>
        <button type="submit" disabled={loading} style={{
          background: "#2e7d32", color: "#fff", border: "none", borderRadius: 6,
          padding: "10px 28px", fontWeight: 600, fontSize: 16, cursor: "pointer"
        }}>
          {loading ? "Đang lưu..." : "Lưu thay đổi"}
        </button>
      </form>
    </div>
  );
};

export default Edit;
