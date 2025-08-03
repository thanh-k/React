import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import TopicService from "../../../services/topicService";

function Edit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    TopicService.getById(id)
      .then(res => {
        // Hỗ trợ cả kiểu {topic: {...}} và {...}
        const topic = res?.topic || res;
        setName(topic?.name || "");
        setDescription(topic?.description || "");
      })
      .catch(() => alert("Không tìm thấy chủ đề!"));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);

    try {
      const res = await TopicService.update(id, formData);
      if (res.success) {
        alert("Cập nhật chủ đề thành công!");
        avigate('/admin/topic');
      } else {
        alert("Cập nhật thất bại: " + (res.message || "Không rõ lỗi!"));
      }
    } catch (err) {
      alert("Cập nhật thất bại: " + err.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 500, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
      <h2>Chỉnh sửa Chủ Đề (ID: {id})</h2>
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
        >{loading ? "Đang lưu..." : "Lưu thay đổi"}</button>
      </form>
    </div>
  );
}

export default Edit;
