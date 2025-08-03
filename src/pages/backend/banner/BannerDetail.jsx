import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import BannerService, { IMAGE_URL } from '../../../services/bannerService';

const BannerDetail = () => {
  const { id } = useParams();
  const [banner, setBanner] = useState(null);

  useEffect(() => {
    (async () => {
      const result = await BannerService.getById(id);
      // Kịch bản API trả về { banner } hoặc { data }
      setBanner(result.banner || result.data);
    })();
  }, [id]);

  if (!banner) return <div>Đang tải dữ liệu...</div>;

  return (
    <div className="content-panel">
      <div className="page-header">
        <h2>Chi tiết Banner #{banner.id}</h2>
      </div>

      <table className="admin-table detail-table">
        <tbody>
          <tr>
            <th>ID</th>
            <td>{banner.id}</td>
          </tr>
          <tr>
            <th>Tên Banner</th>
            <td>{banner.name}</td>
          </tr>
          <tr>
            <th>Vị trí</th>
            <td>{banner.position}</td>
          </tr>
          <tr>
            <th>Hình ảnh</th>
            <td>
              {banner.image ? (
                <img
                  src={`${IMAGE_URL}${banner.image}`}
                  alt={banner.name}
                  width={200}
                  style={{ borderRadius: 8, boxShadow: '0 2px 8px #ddd' }}
                />
              ) : (
                <span>Không có hình ảnh</span>
              )}
            </td>
          </tr>
          <tr>
            <th>Ngày tạo</th>
            <td>{banner.created_at ? new Date(banner.created_at).toLocaleString() : '---'}</td>
          </tr>
          <tr>
            <th>Cập nhật lần cuối</th>
            <td>{banner.updated_at ? new Date(banner.updated_at).toLocaleString() : '---'}</td>
          </tr>
        </tbody>
      </table>

      <div className="mt-3">
        <Link to="/admin/banner" className="btn btn-secondary">
          Danh sách Banner
        </Link>
      </div>
    </div>
  );
};

export default BannerDetail;
