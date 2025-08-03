import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MenuService from "../../../services/menuService";

function List() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    MenuService.getAll()
      .then(res => {
        setMenus(Array.isArray(res.menus) ? res.menus : (Array.isArray(res.menu) ? res.menu : []));
        setLoading(false);
      })
      .catch(() => {
        setMenus([]);
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa menu này?")) {
      MenuService.remove(id)
        .then(res => {
          if (res.success) {
            setMenus(items => items.filter(menu => menu.id !== id));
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

  return (
    <div>
      <h2>Quản lý Menu</h2>
      <div style={{ margin: "16px 0" }}>
        <Link to="add">
          <button style={{
            background: "#1976d2", color: "#fff", border: "none",
            borderRadius: 4, padding: "8px 16px", fontWeight: 600, cursor: "pointer"
          }}>Thêm Menu</button>
        </Link>
      </div>
      <table style={{
        width: "100%", borderCollapse: "collapse", marginBottom: 16,
        background: "#fff", borderRadius: 8, overflow: "hidden", boxShadow: "0 2px 8px #eee"
      }}>
        <thead>
          <tr style={{ background: "#f7f7f7" }}>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>ID</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Tên</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Loại</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Miêu tả</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={5} style={{ padding: 16, textAlign: "center", color: "#888" }}>
                Đang tải...
              </td>
            </tr>
          ) : menus.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ padding: 16, textAlign: "center", color: "#888" }}>
                Không có menu nào.
              </td>
            </tr>
          ) : (
            menus.map(menu => (
              <tr key={menu.id}>
                <td style={{ padding: 12, textAlign: "center" }}>
                  <Link
                    to={`/admin/menu/${menu.id}`}
                    className="btn btn-sm btn-info"
                    title="Xem chi tiết"
                    style={{ minWidth: 36, minHeight: 28, display: "inline-block", fontWeight: 600 }}
                  >
                    {menu.id}
                  </Link>
                </td>
                <td style={{ padding: 12 }}>{menu.name}</td>
                <td style={{ padding: 12 }}>{menu.position}</td>
                <td style={{ padding: 12 }}>{menu.description}</td>
                <td style={{ padding: 12, textAlign: "center" }}>
                  <button
                    style={{
                      background: "#ffc107", color: "#333",
                      border: "none", borderRadius: 4, padding: "6px 14px",
                      fontWeight: 600, marginRight: 8, cursor: "pointer"
                    }}
                    onClick={() => navigate(`edit/${menu.id}`)}
                  >Sửa</button>
                  <button
                    style={{
                      background: "#e53935", color: "#fff",
                      border: "none", borderRadius: 4, padding: "6px 14px",
                      fontWeight: 600, cursor: "pointer"
                    }}
                    onClick={() => handleDelete(menu.id)}
                  >Xóa</button>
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
