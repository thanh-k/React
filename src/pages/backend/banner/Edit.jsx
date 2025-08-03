import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BannerService, { IMAGE_URL } from '../../../services/bannerService';

function Edit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [position, setPosition] = useState('');
    const [status, setStatus] = useState(1);
    const [newImage, setNewImage] = useState(null);
    const [currentImage, setCurrentImage] = useState('');
    const [loading, setLoading] = useState(false);
    const [loadingData, setLoadingData] = useState(true);

    useEffect(() => {
        let ignore = false;
        setLoadingData(true);
        (async () => {
            try {
                const result = await BannerService.getById(id);
                // Chuẩn hóa: API trả về {data: {...}} hoặc {...}
                const banner = result.data || result.banner || result;
                if (banner && !ignore) {
                    setName(banner.name || "");
                    setPosition(banner.position || "");
                    setStatus(banner.status ? parseInt(banner.status) : 1);
                    setCurrentImage(banner.image || "");
                } else if (!ignore) {
                    alert("Không tìm thấy banner để chỉnh sửa.");
                    navigate('/admin/banner');
                }
            } catch (error) {
                if (!ignore) {
                    alert("Lỗi khi tải chi tiết banner. Vui lòng thử lại.");
                    navigate('/admin/banner');
                }
            } finally {
                if (!ignore) setLoadingData(false);
            }
        })();
        return () => { ignore = true; };
    }, [id, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData();
        formData.append('name', name);
        formData.append('position', position);
        formData.append('status', status);
        if (newImage) {
            formData.append('image', newImage);
        }

        try {
            const result = await BannerService.update(id, formData);
            if (result && (result.success || result.status === "success")) {
                alert(result.message || "Cập nhật thành công!");
               c
            } else {
                alert('Cập nhật thất bại: ' + (result.message || 'Lỗi không xác định từ server.'));
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message || 'Không thể kết nối đến server hoặc server gặp lỗi.';
            alert(`Cập nhật thất bại: ${errorMessage}`);
        }
        setLoading(false);
    };

    if (loadingData) {
        return <div style={{ padding: 32 }}>Đang tải dữ liệu...</div>;
    }

    return (
        <div className="content-panel">
            <div className="page-header">
                <h2>Chỉnh sửa Banner (ID: {id})</h2>
            </div>
            <form className="admin-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Tên Banner</label>
                    <input
                        type="text"
                        className="form-control"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Vị trí</label>
                    <select
                        className="form-select form-control"
                        value={position}
                        onChange={e => setPosition(e.target.value)}
                        required
                    >
                        <option value="">-- Chọn vị trí --</option>
                        <option value="slideshow">Slideshow</option>
                        <option value="ads">Quảng cáo (Ads)</option>
                    </select>
                </div>
                <div className="form-group">
                    <label className="form-label">Trạng thái</label>
                    <select
                        className="form-select form-control"
                        value={status}
                        onChange={e => setStatus(Number(e.target.value))}
                        required
                    >
                        <option value={1}>Hiển thị</option>
                        <option value={0}>Ẩn</option>
                    </select>
                </div>
                <div className="form-group">
                    <label className="form-label">Hình ảnh hiện tại</label>
                    {currentImage
                        ? <img src={`${IMAGE_URL}${currentImage}`} alt="Current Banner" style={{ maxWidth: '200px', borderRadius: '4px', display: 'block' }} />
                        : <p>Chưa có ảnh</p>
                    }
                </div>
                <div className="form-group">
                    <label className="form-label">Tải ảnh mới (nếu muốn thay đổi)</label>
                    <input
                        type="file"
                        className="form-control"
                        accept="image/*"
                        onChange={e => setNewImage(e.target.files[0])}
                    />
                </div>
                <div className="form-group">
                    <button type="submit" className="btn btn-success" disabled={loading}>
                        {loading ? "Đang lưu..." : "Lưu thay đổi"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Edit;
