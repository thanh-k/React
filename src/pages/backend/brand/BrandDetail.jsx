import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import BrandService, { IMAGE_URL } from '../../../services/brandService';

const BrandDetail = () => {
  const { id } = useParams();
  const [brand, setBrand] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await BrandService.getById(id);
      setBrand(res.brand || res.data);
    })();
  }, [id]);

  if (!brand) return <div>Đang tải dữ liệu...</div>;

  return (
    <div className="content-panel">
      <div className="page-header">
        <h2>Chi tiết Thương hiệu #{brand.id}</h2>
      </div>

      <table className="admin-table detail-table">
        <tbody>
          <tr>
            <th>ID</th>
            <td>{brand.id}</td>
          </tr>
          <tr>
            <th>Tên thương hiệu</th>
            <td>{brand.name}</td>
          </tr>
          <tr>
            <th>Slug</th>
            <td>{brand.slug}</td>
          </tr>
          <tr>
            <th>Logo</th>
            <td>
              {brand.logo ? (
                <img
                  src={`${IMAGE_URL}${brand.logo}`}
                  alt={brand.name}
                  width={120}
                  style={{ borderRadius: 8, boxShadow: '0 2px 8px #ddd' }}
                />
              ) : (
                <span>Không có logo</span>
              )}
            </td>
          </tr>
          <tr>
            <th>Ngày tạo</th>
            <td>{brand.created_at ? new Date(brand.created_at).toLocaleString() : '---'}</td>
          </tr>
          <tr>
            <th>Cập nhật lần cuối</th>
            <td>{brand.updated_at ? new Date(brand.updated_at).toLocaleString() : '---'}</td>
          </tr>
        </tbody>
      </table>

      <div className="mt-3">
        <Link to="/admin/brand" className="btn btn-secondary">
          Danh sách Thương hiệu
        </Link>
      </div>
    </div>
  );
};

export default BrandDetail;
