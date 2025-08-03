import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BannerService, { IMAGE_URL } from '../../../services/bannerService';

function List() {
    const [banners, setBanners] = useState([]);

    useEffect(() => {
        (async () => {
            try {
                const result = await BannerService.getAll();
                setBanners(result.banners || result.data || []);
            } catch (error) {
                console.error("Lỗi khi tải danh sách banner:", error);
            }
        })();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa banner này?')) {
            try {
                const result = await BannerService.remove(id);
                if (result.success) {
                    alert(result.message);
                    setBanners(banners.filter(banner => banner.id !== id));
                }
            } catch (error) {
                console.error("Lỗi khi xóa banner:", error);
                alert('Xóa banner thất bại.');
            }
        }
    };

    return (
        <div className="content-panel">
            <div className="page-header">
                <h2>Quản lý Banner</h2>
            </div>
            <div className="toolbar mb-3">
                <Link to="/admin/banner/add" className="btn btn-primary">Thêm Banner Mới</Link>
            </div>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Hình ảnh</th>
                        <th>Tên Banner</th>
                        <th>Vị trí</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {banners.map(banner => (
                        <tr key={banner.id}>
                            <td>
                                <Link
                                    to={`/admin/banner/${banner.id}`}
                                    className="btn btn-sm btn-info"
                                    title="Xem chi tiết"
                                >
                                    {banner.id}
                                </Link>
                            </td>
                            <td>
                                {banner.image && 
                                    <img src={`${IMAGE_URL}${banner.image}`} alt={banner.name} width={100} />
                                }
                            </td>
                            <td>{banner.name}</td>
                            <td>{banner.position}</td>
                            <td>
                                <Link to={`/admin/banner/edit/${banner.id}`} className="btn btn-warning btn-sm me-2">Sửa</Link>
                                <button onClick={() => handleDelete(banner.id)} className="btn btn-danger btn-sm">Xóa</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default List;
