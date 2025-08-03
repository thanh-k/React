import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import UserService from "../../../services/UserService";

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await UserService.getById(id);
      setUser(res.user || res.data || null);
    })();
  }, [id]);

  // Hiển thị vai trò trực quan
  const renderRole = (role) => {
    if (role === 'admin') return <span style={{ color: 'red', fontWeight: 600 }}>Quản trị viên</span>;
    if (role === 'customer') return <span style={{ color: 'green', fontWeight: 600 }}>Khách Hàng</span>;
    return <span>{role}</span>;
  };

  if (!user) return <div>Đang tải...</div>;

  return (
    <div className="content-panel">
      <div className="page-header">
        <h2>Chi tiết Thành viên #{user.id}</h2>
      </div>
      <table className="admin-table detail-table">
        <tbody>
          <tr>
            <th style={{ width: "180px" }}>ID</th>
            <td>{user.id}</td>
          </tr>
          <tr>
            <th>Tên</th>
            <td>{user.name}</td>
          </tr>
          <tr>
            <th>Email</th>
            <td>{user.email}</td>
          </tr>
          <tr>
            <th>Vai trò</th>
            <td>{renderRole(user.roles)}</td>
          </tr>
          <tr>
            <th>Ngày tạo</th>
            <td>{user.created_at ? new Date(user.created_at).toLocaleString() : "---"}</td>
          </tr>
          <tr>
            <th>Cập nhật lần cuối</th>
            <td>{user.updated_at ? new Date(user.updated_at).toLocaleString() : "---"}</td>
          </tr>
        </tbody>
      </table>
      <div className="mt-3">
        <Link to="/admin/user" className="btn btn-secondary">
          Danh sách Thành viên
        </Link>
      </div>
    </div>
  );
};

export default UserDetail;
