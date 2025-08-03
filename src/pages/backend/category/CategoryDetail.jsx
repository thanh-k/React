import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import CategoryService from "../../../services/categoryService";

const CategoryDetail = () => {
  const { id } = useParams();
  const [category, setCategory] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await CategoryService.getById(id);
      setCategory(res.category || res.data);
    })();
  }, [id]);

  if (!category) return <div>Đang tải dữ liệu...</div>;

  return (
    <div className="content-panel">
      <div className="page-header">
        <h2>Chi tiết Danh mục #{category.id}</h2>
      </div>

      <table className="admin-table detail-table">
        <tbody>
          <tr>
            <th>ID</th>
            <td>{category.id}</td>
          </tr>
          <tr>
            <th>Tên danh mục</th>
            <td>{category.name}</td>
          </tr>
          <tr>
            <th>Slug</th>
            <td>{category.slug}</td>
          </tr>
          <tr>
            <th>Hình ảnh</th>
            <td>
              {category.image ? (
                <img
                  src={CategoryService.CATEGORY_IMAGE_URL + category.image}
                  alt={category.name}
                  width={120}
                  style={{ borderRadius: 8, boxShadow: '0 2px 8px #ddd' }}
                />
              ) : (
                <span>Không có hình ảnh</span>
              )}
            </td>
          </tr>
          <tr>
            <th>Ngày tạo</th>
            <td>{category.created_at ? new Date(category.created_at).toLocaleString() : '---'}</td>
          </tr>
          <tr>
            <th>Cập nhật lần cuối</th>
            <td>{category.updated_at ? new Date(category.updated_at).toLocaleString() : '---'}</td>
          </tr>
        </tbody>
      </table>

      <div className="mt-3">
        <Link to="/admin/category" className="btn btn-secondary">
          Danh sách Danh mục
        </Link>
      </div>
    </div>
  );
};

export default CategoryDetail;
