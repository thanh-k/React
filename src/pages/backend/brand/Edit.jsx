import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BrandService from "../../../services/brandService";

function Edit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [oldImage, setOldImage] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true); // Loading khi lấy dữ liệu cũ
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;
    setLoadingData(true);
    BrandService.getById(id)
      .then(res => {
        // Chuẩn hóa object: API trả về {brand:{...}} hoặc {...}
        console.log("API brand getById trả về:", res);
        const b = res.brand || res;
        if (!ignore) {
          setName(b.name || "");
          setOldImage(b.image || "");
        }
      })
      .catch(() => {
        if (!ignore) alert("Không lấy được dữ liệu thương hiệu!");
      })
      .finally(() => {
        if (!ignore) setLoadingData(false);
      });
    return () => { ignore = true };
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    if (image) formData.append("image", image);

    try {
      const res = await BrandService.update(id, formData);
      if ((res && res.success) || (res && res.status === "success")) {
        alert("Cập nhật thương hiệu thành công!");
        avigate('/admin/brand');
      } else {
        alert("Cập nhật thất bại: " + (res.message || "Không rõ lỗi!"));
      }
    } catch (err) {
      alert("Cập nhật thất bại: " + err.message);
    }
    setLoading(false);
  };

  // Hiển thị ảnh cũ (nếu có)
  const renderOldImage = () => {
    if (!oldImage) return <span style={{ color: "#888" }}>Chưa có ảnh</span>;
    // Nếu API trả về chỉ tên file, cần điều chỉnh đường dẫn ảnh cho đúng
    // Gợi ý: thêm biến BASE_URL hoặc IMAGE_URL cho BrandService
    const baseURL = BrandService.IMAGE_URL || "http://localhost/PHPAPI/uploads/brand/";
    return (
      <img
        src={oldImage.startsWith("http") ? oldImage : baseURL + oldImage}
        alt="Ảnh thương hiệu"
        style={{ maxWidth: 120, maxHeight: 80, borderRadius: 6, border: "1px solid #ccc" }}
      />
    );
  };

  if (loadingData) {
    return (
      <div style={{ maxWidth: 600, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
        <h2>Chỉnh sửa Thương hiệu (ID: {id})</h2>
        <hr />
        <p>Đang tải dữ liệu...</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
      <h2>Chỉnh sửa Thương hiệu (ID: {id})</h2>
      <hr />
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tên Thương hiệu</b></label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Hình ảnh hiện tại</b></label>
          <div style={{ marginTop: 4 }}>{renderOldImage()}</div>
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tải ảnh mới (nếu muốn thay đổi)</b></label>
          <input
            type="file"
            accept="image/*"
            onChange={e => setImage(e.target.files[0])}
            style={{ width: "100%", marginTop: 4 }}
          />
        </div>
        <button
          type="submit"
          disabled={loading || loadingData}
          style={{
            background: "#2e7d32", color: "#fff", border: "none", borderRadius: 6,
            padding: "10px 28px", fontWeight: 600, fontSize: 16, cursor: "pointer"
          }}
        >{loading ? "Đang lưu..." : "Lưu thay đổi"}</button>
      </form>
    </div>
  );
}

export default Edit;
