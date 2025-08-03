import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PostService from "../../../services/postService";
import TopicService from "../../../services/topicService";

function Edit() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [topicId, setTopicId] = useState("");
  const [image, setImage] = useState(null);
  const [oldImage, setOldImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [topics, setTopics] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    PostService.getById(id).then(res => {
      const post = res?.post || res;
      setTitle(post?.title || "");
      setDescription(post?.description || "");
      setContent(post?.content || "");
      setTopicId(post?.topic_id || "");
      setOldImage(post?.thumbnail || "");
    });

    TopicService.getAll()
      .then(res => {
        setTopics(res?.topics || res?.data || []);
      })
      .catch(err => console.log(err));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("content", content);
    formData.append("topic_id", topicId);
    formData.append("type", "post"); // BẮT BUỘC cho đúng DB
    if (image) formData.append("thumbnail", image);

     try {
    const res = await PostService.update(id, formData);
    console.log("API response update:", res); // THÊM DÒNG NÀY
    if (res.success) {
      alert("Cập nhật bài viết thành công!");
      navigate("..");
    } else {
      alert("Cập nhật thất bại: " + (res.message || JSON.stringify(res) || "Không rõ lỗi!"));
    }
  } catch (err) {
    alert("Cập nhật thất bại (catch): " + (err.message || JSON.stringify(err)));
  }
  setLoading(false);
};

  const renderOldImage = () => {
    if (!oldImage) return <span style={{ color: "#888" }}>Chưa có ảnh</span>;
    return (
      <img
        src={
          oldImage.startsWith("http")
            ? oldImage
            : `http://localhost/PHPAPI/assets/post/${oldImage}`
        }
        alt="Ảnh bài viết"
        style={{ maxWidth: 120, maxHeight: 80, borderRadius: 6, border: "1px solid #ccc" }}
      />
    );
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
      <h2>Chỉnh sửa Bài Viết (ID: {id})</h2>
      <hr />
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tiêu đề bài viết</b></label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Miêu tả</b></label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Nội dung bài viết</b></label>
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Chọn chủ đề</b></label>
          <select
            value={topicId}
            onChange={e => setTopicId(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          >
            <option value="">Chọn chủ đề</option>
            {topics.map(topic => (
              <option key={topic.id} value={topic.id}>{topic.name}</option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Hình ảnh hiện tại</b></label>
          <div style={{ marginTop: 4 }}>{renderOldImage()}</div>
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tải ảnh mới (nếu muốn thay đổi)</b></label>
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
        >{loading ? "Đang lưu..." : "Lưu thay đổi"}</button>
      </form>
    </div>
  );
}

export default Edit;
