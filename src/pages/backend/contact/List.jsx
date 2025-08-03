import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ContactService from "../../../services/contactService";

function List() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    ContactService.getAll()
      .then(res => {
        setContacts(Array.isArray(res.contacts) ? res.contacts : (Array.isArray(res.contact) ? res.contact : []));
        setLoading(false);
      })
      .catch(() => {
        setContacts([]);
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa liên hệ này?")) {
      ContactService.remove(id)
        .then(res => {
          if (res.success) {
            setContacts(items => items.filter(contact => contact.id !== id));
            alert("Xóa thành công!");
          } else {
            alert("Xóa thất bại: " + (res.message || "Không rõ lỗi!"));
          }
        })
        .catch(err => {
          alert("Xóa thất bại: " + err.message);
        });
    }
  };

  // Hàm hiển thị trạng thái
  const renderStatus = (status) => {
    if (String(status) === "1")
      return <span style={{ color: "green", fontWeight: 600 }}>Đã trả lời</span>;
    if (String(status) === "0")
      return <span style={{ color: "red", fontWeight: 600 }}>Chưa trả lời</span>;
    return <span style={{ color: "#888" }}>Không rõ</span>;
  };

  return (
    <div>
      <h2>Quản lý Liên hệ</h2>
      <div style={{ margin: "16px 0" }}>
        <Link to="add">
          <button style={{
            background: "#1976d2", color: "#fff", border: "none",
            borderRadius: 4, padding: "8px 16px", fontWeight: 600, cursor: "pointer"
          }}>Thêm Liên Hệ</button>
        </Link>
      </div>
      <table style={{
        width: "100%", borderCollapse: "collapse", marginBottom: 16,
        background: "#fff", borderRadius: 8, overflow: "hidden", boxShadow: "0 2px 8px #eee"
      }}>
        <thead>
          <tr style={{ background: "#f7f7f7" }}>
            <th style={{ padding: 12 }}>ID</th>
            <th style={{ padding: 12 }}>Tên</th>
            <th style={{ padding: 12 }}>Email</th>
            <th style={{ padding: 12 }}>Phone</th>
            <th style={{ padding: 12 }}>Tiêu Đề</th>
            <th style={{ padding: 12 }}>Nội dung</th>
            <th style={{ padding: 12 }}>Trạng thái</th>
            <th style={{ padding: 12 }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={8} style={{ padding: 16, textAlign: "center", color: "#888" }}>
                Đang tải...
              </td>
            </tr>
          ) : contacts.length === 0 ? (
            <tr>
              <td colSpan={8} style={{ padding: 16, textAlign: "center", color: "#888" }}>
                Không có liên hệ nào.
              </td>
            </tr>
          ) : (
            contacts.map(contact => (
              <tr key={contact.id}>
                <td style={{ padding: 12, textAlign: "center" }}>
                  <Link
                    to={`/admin/contact/${contact.id}`}
                    className="btn btn-sm btn-info"
                    title="Xem chi tiết"
                    style={{ minWidth: 36, minHeight: 28, display: "inline-block", fontWeight: 600 }}
                  >
                    {contact.id}
                  </Link>
                </td>
                <td style={{ padding: 12 }}>{contact.name}</td>
                <td style={{ padding: 12 }}>{contact.email}</td>
                <td style={{ padding: 12 }}>{contact.phone}</td>
                <td style={{ padding: 12 }}>{contact.title}</td>
                <td style={{ padding: 12 }}>{contact.content}</td>
                <td style={{ padding: 12, textAlign: "center" }}>
                  {renderStatus(contact.status)}
                </td>
                <td style={{ padding: 12, textAlign: "center" }}>
                  <button
                    style={{
                      background: "#ffc107", color: "#333",
                      border: "none", borderRadius: 4, padding: "6px 14px",
                      fontWeight: 600, marginRight: 8, cursor: "pointer"
                    }}
                    onClick={() => navigate(`edit/${contact.id}`)}
                  >Sửa</button>
                  <button
                    style={{
                      background: "#e53935", color: "#fff",
                      border: "none", borderRadius: 4, padding: "6px 14px",
                      fontWeight: 600, cursor: "pointer"
                    }}
                    onClick={() => handleDelete(contact.id)}
                  >Xóa</button>
                  <button
                    style={{
                    background: "#1976d2", color: "#fff",
                    border: "none", borderRadius: 4, padding: "6px 14px",
                    fontWeight: 600, marginRight: 8, cursor: "pointer"
                    }}
                  onClick={() => navigate(`/admin/contact/rep/${contact.id}`)}
                  >
                  Trả lời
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
