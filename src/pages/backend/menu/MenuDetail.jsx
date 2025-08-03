import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import MenuService from "../../../services/menuService";

const MenuDetail = () => {
  const { id } = useParams();
  const [menu, setMenu] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await MenuService.getById(id);
        setMenu(res.menu || res.data);
      } catch (error) {
        console.error("Lỗi khi tải menu:", error);
      }
    })();
  }, [id]);

  if (!menu) return <div>Đang tải dữ liệu...</div>;

  return (
    <div className="content-panel">
      <div className="page-header">
        <h2>Chi tiết Menu #{menu.id}</h2>
      </div>

      <table className="admin-table detail-table">
        <tbody>
          <tr>
            <th>ID</th>
            <td>{menu.id}</td>
          </tr>
          <tr>
            <th>Tên menu</th>
            <td>{menu.name}</td>
          </tr>
          <tr>
            <th>Vị trí</th>
            <td>{menu.position}</td>
          </tr>
          <tr>
            <th>Trạng thái</th>
            <td>{menu.status}</td>
          </tr>
          <tr>
            <th>Ngày tạo</th>
            <td>{menu.created_at ? new Date(menu.created_at).toLocaleString() : "---"}</td>
          </tr>
          <tr>
            <th>Cập nhật lần cuối</th>
            <td>{menu.updated_at ? new Date(menu.updated_at).toLocaleString() : "---"}</td>
          </tr>
        </tbody>
      </table>

      <div className="mt-3">
        <Link to="/admin/menu" className="btn btn-secondary">
          Danh sách Menu
        </Link>
      </div>
    </div>
  );
};

export default MenuDetail;
