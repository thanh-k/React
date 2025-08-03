import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ContactService from "../../../services/contactService";

function Add() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("title", title);
    formData.append("content", content);

    try {
      const res = await ContactService.create(formData);
      if (res.success) {
        alert("Thêm liên hệ thành công!");
        avigate('/admin/contact'); 
      } else {
        alert("Thêm thất bại: " + (res.message || "Không rõ lỗi!"));
      }
    } catch (err) {
      alert("Thêm thất bại: " + err.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
      <h2>Thêm Liên Hệ Mới</h2>
      <hr />
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tên</b></label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Email</b></label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Phone</b></label>
          <input type="text" value={phone} onChange={e => setPhone(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tiêu đề</b></label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Nội dung</b></label>
          <textarea value={content} onChange={e => setContent(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4, minHeight: 80 }} />
        </div>
        <button type="submit" disabled={loading}
          style={{
            background: "#2e7d32", color: "#fff", border: "none", borderRadius: 6,
            padding: "10px 28px", fontWeight: 600, fontSize: 16, cursor: "pointer"
          }}>{loading ? "Đang lưu..." : "Lưu"}</button>
      </form>
    </div>
  );
}
export default Add;
