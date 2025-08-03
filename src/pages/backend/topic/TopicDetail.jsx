import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import TopicService from "../../../services/topicService";

function TopicDetail() {
  const { id } = useParams();
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      TopicService.getById(id)
        .then((res) => {
          setTopic(res.topic || res.data || null);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Lỗi khi tải chi tiết chủ đề:", err);
          setLoading(false);
        });
    }
  }, [id]);

  // Xử lý trạng thái chủ đề
  const renderStatus = (status) => {
    if (String(status) === "1") return <span style={{ color: "green" }}>Hiển thị</span>;
    if (String(status) === "0") return <span style={{ color: "gray" }}>Ẩn</span>;
    return <span style={{ color: "orange" }}>Không rõ</span>;
  };

  if (loading) return <div>Đang tải chi tiết chủ đề...</div>;
  if (!topic) return <div>Không tìm thấy chủ đề.</div>;

  return (
    <div className="content-panel">
      <div className="page-header">
        <h2>Chi tiết Chủ đề #{topic.id}</h2>
      </div>
      <table className="admin-table detail-table mt-3">
        <tbody>
          <tr>
            <th style={{ width: "200px" }}>ID</th>
            <td>{topic.id}</td>
          </tr>
          <tr>
            <th>Tên chủ đề</th>
            <td>{topic.name}</td>
          </tr>
          <tr>
            <th>Miêu tả</th>
            <td>{topic.description}</td>
          </tr>
          <tr>
            <th>Trạng thái</th>
            <td>{renderStatus(topic.status)}</td>
          </tr>
          <tr>
            <th>Ngày tạo</th>
            <td>{topic.created_at ? new Date(topic.created_at).toLocaleString() : "---"}</td>
          </tr>
          <tr>
            <th>Cập nhật lần cuối</th>
            <td>{topic.updated_at ? new Date(topic.updated_at).toLocaleString() : "---"}</td>
          </tr>
        </tbody>
      </table>
      <div className="mt-3">
        <Link to="/admin/topic" className="btn btn-secondary">Danh sách Chủ đề</Link>
      </div>
    </div>
  );
}

export default TopicDetail;
