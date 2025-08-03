import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MenuService from "../../../services/menuService"; // sửa đường dẫn đúng dự án

function MenuList() {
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

  return (
    <div>
      <h2>Quản lý Menu</h2>
      <table style={{
        width: "100%", borderCollapse: "collapse", marginBottom: 16,
        background: "#fff", borderRadius: 8, overflow: "hidden", boxShadow: "0 2px 8px #eee"
      }}>
        <thead>
          <tr style={{ background: "#f7f7f7" }}>
            <th style={{ padding: 12 }}>ID</th>
            <th style={{ padding: 12 }}>Tên Menu</th>
            <th style={{ padding: 12 }}>Vị trí</th>
            <th style={{ padding: 12 }}>Hình ảnh</th>
            <th style={{ padding: 12 }}>Trạng thái</th>
            <th style={{ padding: 12 }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={6} style={{ padding: 16, textAlign: "center", color: "#888" }}>Đang tải...</td>
            </tr>
          ) : menus.length === 0 ? (
            <tr>
              <td colSpan={6} style={{ padding: 16, textAlign: "center", color: "#888" }}>Không có menu nào.</td>
            </tr>
          ) : (
            menus.map(menu => (
              <tr key={menu.id}>
                <td style={{ padding: 12 }}>{menu.id}</td>
                <td style={{ padding: 12 }}>{menu.name}</td>
                <td style={{ padding: 12 }}>{menu.position}</td>
                <td style={{ padding: 12 }}>
                  {menu.image ? (
                    <img
                      src={MenuService.MENU_IMAGE_URL + menu.image}
                      alt={menu.name}
                      width={120}
                      style={{ borderRadius: 8, boxShadow: '0 2px 8px #ddd' }}
                    />) : (
                    <span style={{ color: "#aaa" }}>Không ảnh</span>)}
                </td>
                <td style={{ padding: 12 }}>
                  {menu.status === 1
                    ? <span style={{ color: "green" }}>Kích hoạt</span>
                    : <span style={{ color: "gray" }}>Ẩn</span>
                  }
                </td>
                <td style={{ padding: 12 }}>
                  <Link to={`/admin/menu/${menu.id}`}>Xem</Link>
                  {/* Thêm nút sửa/xóa nếu cần */}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MenuList;
