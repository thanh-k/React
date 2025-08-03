import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PostService from "../../../services/postService";
import TopicService from "../../../services/topicService";

function Add() {
  const [title, setTitle] = useState("");         // Tiêu đề
  const [description, setDescription] = useState(""); // Miêu tả
  const [content, setContent] = useState("");     // Nội dung
  const [topicId, setTopicId] = useState("");     // ID chủ đề
  const [image, setImage] = useState(null);       // Ảnh
  const [loading, setLoading] = useState(false);
  const [topics, setTopics] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    TopicService.getAll()
      .then((response) => {
        setTopics(response.topics || response.data || []);
        // console.log("API Chủ đề trả về:", response); // Debug nếu cần
      })
      .catch((error) => console.error("Lỗi khi tải danh sách chủ đề:", error));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description); // MIÊU TẢ
    formData.append("content", content);         // NỘI DUNG
    formData.append("topic_id", topicId);
    formData.append("type", "post"); // Bắt buộc nếu DB yêu cầu

    if (image) {
      formData.append("thumbnail", image);
    }

    try {
      const res = await PostService.create(formData);
      console.log("API response add:", res); // Log lại response để debug
      if (res.success) {
        alert("Thêm bài viết thành công!");
        navigate("admin/post");
      } else {
        alert("Thêm thất bại: " + (res.message || JSON.stringify(res) || "Không rõ lỗi!"));
      }
    } catch (err) {
      alert("Thêm thất bại (catch): " + (err.message || JSON.stringify(err)));
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', background: '#fff', padding: 24, borderRadius: 12 }}>
      <h2>Thêm Bài Viết</h2>
      <hr />
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tiêu đề bài viết</b></label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          />
        </div>

        <div style={{ marginBottom: 18 }}>
          <label><b>Miêu tả</b></label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          />
        </div>

        <div style={{ marginBottom: 18 }}>
          <label><b>Nội dung bài viết</b></label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          />
        </div>

        <div style={{ marginBottom: 18 }}>
          <label><b>Chọn chủ đề</b></label>
          <select
            value={topicId}
            onChange={(e) => setTopicId(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          >
            <option value="">Chọn chủ đề</option>
            {topics.map((topic) => (
              <option key={topic.id} value={topic.id}>{topic.name}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 18 }}>
          <label><b>Hình ảnh</b></label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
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
        >
          {loading ? "Đang lưu..." : "Lưu bài viết"}
        </button>
      </form>
    </div>
  );
}

export default Add;
