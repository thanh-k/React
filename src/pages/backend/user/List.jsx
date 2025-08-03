import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import UserService from "../../../services/UserService";

function decodeHtml(html) {
  var txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

const List = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    UserService.getAll()
      .then(res => {
        setUsers(res.users || res.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa thành viên này?")) {
      UserService.remove(id)
        .then(res => {
          if (res.success) {
            setUsers(users => users.filter(u => u.id !== id));
            alert("Xóa thành viên thành công!");
          } else {
            alert("Xóa thất bại: " + (res.message || "Không rõ lỗi!"));
          }
        })
        .catch(err => {
          alert("Xóa thất bại: " + err.message);
        });
    }
  };

  return (
    <div>
      <h2>Quản lý Thành viên</h2>
      <div style={{ margin: "16px 0" }}>
        <Link to="add">
          <button style={{
            background: "#1976d2", color: "#fff", border: "none",
            borderRadius: 4, padding: "8px 16px", fontWeight: 600, cursor: "pointer"
          }}>
            Thêm Thành viên
          </button>
        </Link>
      </div>
      <table style={{
        width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: 8,
        overflow: "hidden", boxShadow: "0 2px 8px #eee"
      }}>
        <thead>
          <tr style={{ background: "#f7f7f7" }}>
            <th style={{ padding: 12 }}>ID</th>
            <th style={{ padding: 12 }}>Họ và Tên</th>
            <th style={{ padding: 12 }}>Username</th>
            <th style={{ padding: 12 }}>Quyền</th>
            <th style={{ padding: 12 }}>Email</th>
            <th style={{ padding: 12 }}>Số điện thoại</th>
            <th style={{ padding: 12 }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={8} style={{ textAlign: "center", color: "#888" }}>Đang tải...</td>
            </tr>
          ) : users.length === 0 ? (
            <tr>
              <td colSpan={8} style={{ textAlign: "center", color: "#888" }}>Không có thành viên nào.</td>
            </tr>
          ) : (
            users.map(user => (
              <tr key={user.id}>
                <td style={{ padding: 12, textAlign: "center" }}>
                  <Link
                    to={`/admin/user/${user.id}`}
                    className="btn btn-sm btn-info"
                    title="Xem chi tiết"
                    style={{ minWidth: 36, minHeight: 28, display: "inline-block", fontWeight: 600 }}
                  >
                    {user.id}
                  </Link>
                </td>
                <td style={{ padding: 12 }}>{user.name}</td>
                <td style={{ padding: 12 }}>{user.username}</td>
                <td style={{ padding: 12 }}>{user.roles}</td>
                <td style={{ padding: 12 }}>{user.email}</td>
                <td style={{ padding: 12 }}>{user.phone}</td>
                <td style={{ padding: 12, textAlign: "center" }}>
                  <button
                    style={{
                      background: "#ffc107", color: "#333",
                      border: "none", borderRadius: 4, padding: "6px 14px",
                      fontWeight: 600, marginRight: 8, cursor: "pointer"
                    }}
                    onClick={() => navigate(`edit/${user.id}`)}
                  >Sửa</button>
                  <button
                    style={{
                      background: "#e53935", color: "#fff",
                      border: "none", borderRadius: 4, padding: "6px 14px",
                      fontWeight: 600, cursor: "pointer"
                    }}
                    onClick={() => handleDelete(user.id)}
                  >Xóa</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default List;
