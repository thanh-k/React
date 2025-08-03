import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import TopicService from "../../../services/topicService";

function Add() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);

    try {
      const res = await TopicService.create(formData);
      if (res.success) {
        alert("Thêm chủ đề thành công!");
        avigate('/admin/topic');
      } else {
        alert("Thêm thất bại: " + (res.message || "Không rõ lỗi!"));
      }
    } catch (err) {
      alert("Thêm thất bại: " + err.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 500, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
      <h2>Thêm Chủ Đề</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 16 }}>
          <label><b>Tên chủ đề</b></label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label><b>Miêu tả</b></label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#2e7d32", color: "#fff", border: "none", borderRadius: 6,
            padding: "10px 28px", fontWeight: 600, fontSize: 16, cursor: "pointer"
          }}
        >{loading ? "Đang lưu..." : "Lưu chủ đề"}</button>
      </form>
    </div>
  );
}

export default Add;
