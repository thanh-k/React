import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MenuService from "../../../services/menuService";

function Add() {
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("position", position);
    formData.append("description", description);

    try {
      const res = await MenuService.create(formData);
      if (res.success) {
        alert("Thêm menu thành công!");
        avigate('/admin/menu');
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
      <h2>Thêm Menu Mới</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tên Menu</b></label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} required style={{ width: "100%" }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Loại (Position)</b></label>
          <input type="text" value={position} onChange={e => setPosition(e.target.value)} required style={{ width: "100%" }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Miêu tả</b></label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} style={{ width: "100%" }} />
        </div>
        <button type="submit" disabled={loading}
          style={{ background: "#2e7d32", color: "#fff", border: "none", borderRadius: 6, padding: "10px 28px", fontWeight: 600, fontSize: 16, cursor: "pointer" }}>
          {loading ? "Đang lưu..." : "Lưu"}
        </button>
      </form>
    </div>
  );
}
export default Add;
