import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PostService from "../../../services/postService";
import TopicService from "../../../services/topicService";

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    PostService.getAll()
      .then(res => {
        setPosts(res.posts || []);
        setLoading(false);
      })
      .catch(err => {
        setPosts([]);
        setLoading(false);
        console.log(err);
      });

    TopicService.getAll()
      .then(res => {
        setTopics(res.topics || []);
      })
      .catch(err => console.log(err));
  }, []);

  const getTopicName = (topic_id) => {
    const topic = topics.find(topic => topic.id === topic_id);
    return topic ? topic.name : 'Chưa có chủ đề';
  };

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      PostService.remove(id)
        .then((res) => {
          if (res.success) {
            setPosts(posts => posts.filter(post => post.id !== id));
            alert("Xóa bài viết thành công!");
          } else {
            alert("Xóa thất bại: " + (res.message || "Không rõ lỗi!"));
          }
        })
        .catch((err) => {
          alert("Xóa thất bại: " + err.message);
        });
    }
  };

  return (
    <div>
      <h2>Quản lý Bài Viết</h2>
      <div style={{ margin: "16px 0" }}>
        <Link to="add">
          <button
            style={{
              background: "#1976d2", color: "#fff", border: "none",
              borderRadius: 4, padding: "8px 16px", fontWeight: 600, cursor: "pointer"
            }}
          >
            Thêm Bài Viết
          </button>
        </Link>
      </div>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginBottom: 16,
          background: "#fff",
          borderRadius: 8,
          overflow: "hidden",
          boxShadow: "0 2px 8px #eee"
        }}
      >
        <thead>
          <tr style={{ background: "#f7f7f7" }}>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>ID</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Chủ đề</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Tiêu đề</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Nội dung</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Miêu tả</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Hình ảnh</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={7} style={{ padding: 16, textAlign: "center", color: "#888" }}>
                Đang tải...
              </td>
            </tr>
          ) : posts.length === 0 ? (
            <tr>
              <td colSpan={7} style={{ padding: 16, textAlign: "center", color: "#888" }}>
                Không có bài viết nào.
              </td>
            </tr>
          ) : (
            posts.map((post) => (
              <tr key={post.id}>
                <td style={{ padding: 12, textAlign: "center" }}>
                  <Link
                    to={`/admin/post/${post.id}`}
                    className="btn btn-sm btn-info"
                    title="Xem chi tiết"
                    style={{ minWidth: 36, minHeight: 28, display: "inline-block", fontWeight: 600 }}
                  >
                    {post.id}
                  </Link>
                </td>
                <td style={{ padding: 12 }}>{getTopicName(post.topic_id)}</td>
                <td style={{ padding: 12 }}>{post.title}</td>
                <td style={{ padding: 12 }}>{post.content}</td>
                <td style={{ padding: 12 }}>{post.description}</td>
                <td style={{ padding: 12, textAlign: "center" }}>
                  {post.thumbnail ? (
                    <img
                      src={`http://localhost/PHPAPI/assets/post/${post.thumbnail}`}
                      alt={post.title}
                      style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 8, boxShadow: "0 1px 4px #ccc" }}
                    />
                  ) : (
                    <span style={{ color: "#aaa" }}>[Không có ảnh]</span>
                  )}
                </td>
                <td style={{ padding: 12, textAlign: "center" }}>
                  <button
                    style={{
                      background: "#ffc107", color: "#333",
                      border: "none", borderRadius: 4, padding: "6px 14px",
                      fontWeight: 600, marginRight: 8, cursor: "pointer"
                    }}
                    onClick={() => navigate(`edit/${post.id}`)}
                  >
                    Sửa
                  </button>
                  <button
                    style={{
                      background: "#e53935", color: "#fff",
                      border: "none", borderRadius: 4, padding: "6px 14px",
                      fontWeight: 600, cursor: "pointer"
                    }}
                    onClick={() => handleDelete(post.id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PostList;
