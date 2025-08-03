import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import TopicService from "../../../services/topicService";

function List() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadTopics();
  }, []);

  const loadTopics = () => {
    setLoading(true);
    TopicService.getAll()
      .then(res => {
        setTopics(res.topics || res.data || []);
        setLoading(false);
      })
      .catch(err => {
        setTopics([]);
        setLoading(false);
        alert("Lỗi tải chủ đề!");
      });
  };

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa chủ đề này?")) {
      TopicService.remove(id)
        .then(res => {
          if (res.success) {
            setTopics(topics => topics.filter(t => t.id !== id));
            alert("Xóa thành công!");
          } else {
            alert("Xóa thất bại: " + (res.message || "Không rõ lỗi!"));
          }
        })
        .catch(err => alert("Lỗi xoá: " + err.message));
    }
  };

  return (
    <div>
      <h2>Quản lý Chủ đề bài viết</h2>
      <div style={{ margin: "16px 0" }}>
        <Link to="add">
          <button
            style={{
              background: "#1976d2", color: "#fff", border: "none",
              borderRadius: 4, padding: "8px 16px", fontWeight: 600, cursor: "pointer"
            }}
          >
            Thêm Chủ Đề
          </button>
        </Link>
      </div>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#fff",
          borderRadius: 8,
          overflow: "hidden",
          boxShadow: "0 2px 8px #eee"
        }}
      >
        <thead>
          <tr style={{ background: "#f7f7f7" }}>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>ID</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Tên chủ đề</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Miêu tả</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={4} style={{ padding: 16, textAlign: "center", color: "#888" }}>
                Đang tải...
              </td>
            </tr>
          ) : topics.length === 0 ? (
            <tr>
              <td colSpan={4} style={{ padding: 16, textAlign: "center", color: "#888" }}>
                Không có chủ đề nào.
              </td>
            </tr>
          ) : (
            topics.map(topic => (
              <tr key={topic.id}>
                <td style={{ padding: 12, textAlign: "center" }}>
                  <Link
                    to={`/admin/topic/${topic.id}`}
                    className="btn btn-sm btn-info"
                    title="Xem chi tiết"
                    style={{ minWidth: 36, minHeight: 28, display: "inline-block", fontWeight: 600 }}
                  >
                    {topic.id}
                  </Link>
                </td>
                <td style={{ padding: 12 }}>{topic.name}</td>
                <td style={{ padding: 12 }}>{topic.description}</td>
                <td style={{ padding: 12, textAlign: "center" }}>
                  <button
                    style={{
                      background: "#ffc107", color: "#333",
                      border: "none", borderRadius: 4, padding: "6px 14px",
                      fontWeight: 600, marginRight: 8, cursor: "pointer"
                    }}
                    onClick={() => navigate(`edit/${topic.id}`)}
                  >
                    Sửa
                  </button>
                  <button
                    style={{
                      background: "#e53935", color: "#fff",
                      border: "none", borderRadius: 4, padding: "6px 14px",
                      fontWeight: 600, cursor: "pointer"
                    }}
                    onClick={() => handleDelete(topic.id)}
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
}

export default List;
