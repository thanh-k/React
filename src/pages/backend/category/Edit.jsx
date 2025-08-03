import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CategoryService from "../../../services/categoryService";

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
    CategoryService.getById(id)
      .then(res => {
        // Chuẩn hóa object: API trả về {category:{...}} hoặc {...}
        console.log("API category getById trả về:", res);
        const c = res.category || res;
        if (!ignore) {
          setName(c.name || "");
          setOldImage(c.image || "");
        }
      })
      .catch(() => {
        if (!ignore) alert("Không lấy được dữ liệu danh mục!");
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
      const res = await CategoryService.update(id, formData);
      if ((res && res.success) || (res && res.status === "success")) {
        alert("Cập nhật danh mục thành công!");
        avigate('/admin/category');      } else {
        alert("Cập nhật thất bại: " + (res.message || "Không rõ lỗi!"));
      }
    } catch (err) {
      alert("Cập nhật thất bại: " + err.message);
    }
    setLoading(false);
  };

  const renderOldImage = () => {
    if (!oldImage) return <span style={{ color: "#888" }}>Chưa có ảnh</span>;
    return (
      <img
        src={oldImage.startsWith("http") ? oldImage : (CategoryService.CATEGORY_IMAGE_URL || "/uploads/category/") + oldImage}
        alt="Ảnh danh mục"
        style={{ maxWidth: 120, maxHeight: 80, borderRadius: 6, border: "1px solid #ccc" }}
      />
    );
  };

  if (loadingData) {
    return (
      <div style={{ maxWidth: 600, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
        <h2>Chỉnh sửa Danh mục (ID: {id})</h2>
        <hr />
        <p>Đang tải dữ liệu...</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
      <h2>Chỉnh sửa Danh mục (ID: {id})</h2>
      <hr />
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tên Danh Mục</b></label>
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
