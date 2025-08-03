import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BannerService from '../../../services/bannerService';

function Add() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [position, setPosition] = useState('slideshow');
    const [status, setStatus] = useState(1);
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', name);
        formData.append('position', position);
        formData.append('status', status);
        formData.append('image', image);

        try {
  const result = await BannerService.create(formData);
  alert('Thêm banner thành công!');
  navigate('/admin/banner');
} catch (error) {
  console.error("Lỗi khi thêm banner:", error);
  alert('Thêm banner thất bại.');
}
    };

    return (
        <div className="content-panel">
            <div className="page-header">
                <h2>Thêm Banner Mới</h2>
            </div>
            <form className="admin-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Tên Banner</label>
                    <input type="text" className="form-control" onChange={(e) => setName(e.target.value)} required />
                </div>
                 <div className="form-group">
                    <label className="form-label">Vị trí</label>
                    <input type="text" className="form-control" value={position} onChange={(e) => setPosition(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label className="form-label">Trạng thái</label>
                    <select className="form-select form-control" value={status} onChange={(e) => setStatus(e.target.value)}>
                        <option value="1">Hiển thị</option>
                        <option value="0">Ẩn</option>
                    </select>
                </div>
                <div className="form-group">
                    <label className="form-label">Hình ảnh</label>
                    <input type="file" className="form-control" onChange={(e) => setImage(e.target.files[0])} required />
                </div>
                <div className="form-group">
                    <button type="submit" className="btn btn-success">Lưu</button>
                </div>
            </form>
        </div>
    );
}

export default Add;
