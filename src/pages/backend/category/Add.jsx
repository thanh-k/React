import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CategoryService from "../../../services/categoryService";

function Add() {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    if (image) formData.append("image", image);

    try {
      const res = await CategoryService.create(formData);
      if (res.success) {
        alert("Thêm danh mục thành công!");
        avigate('/admin/category'); 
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
      <h2>Thêm Danh mục Mới</h2>
      <hr />
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tên Danh Mục</b></label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Hình ảnh</b></label>
          <input
            type="file"
            accept="image/*"
            onChange={e => setImage(e.target.files[0])}
            style={{ width: "100%", marginTop: 4 }}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#2e7d32", color: "#fff", border: "none", borderRadius: 6,
            padding: "10px 28px", fontWeight: 600, fontSize: 16, cursor: "pointer"
          }}
        >{loading ? "Đang lưu..." : "Lưu"}</button>
      </form>
    </div>
  );
}
export default Add;

