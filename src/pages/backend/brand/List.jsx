import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BrandService from "../../../services/brandService";

const IMAGE_URL = "http://localhost/PHPAPI/assets/brand/";

function List() {
  const [brands, setBrands] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    BrandService.getAll()
      .then(res => setBrands(res.brands || []))
      .catch(() => setBrands([]));
  }, []);

  const getImageSrc = (image) => {
    if (!image) return "";
    if (image.startsWith("http")) return image;
    return IMAGE_URL + image;
  };

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa thương hiệu này?")) {
      BrandService.remove(id)
        .then((res) => {
          if (res.success) {
            setBrands(brands => brands.filter(brand => brand.id !== id));
            alert("Xóa thành công!");
          } else {
            alert("Xóa thất bại: " + (res.message || "Không rõ lỗi!"));
          }
        })
        .catch((err) => {
          alert("Xóa thất bại: " + err.message);
        });
    }
  };

  return (
    <div>
      <h2>Quản lý Thương hiệu</h2>
      <div style={{ margin: "16px 0" }}>
        <Link to="add">
          <button style={{
            background: "#1976d2", color: "#fff", border: "none",
            borderRadius: 4, padding: "8px 16px", fontWeight: 600, cursor: "pointer"
          }}>Thêm Thương hiệu Mới</button>
        </Link>
      </div>
      <table style={{
        width: "100%", borderCollapse: "collapse", marginBottom: 16,
        background: "#fff", borderRadius: 8, overflow: "hidden", boxShadow: "0 2px 8px #eee"
      }}>
        <thead>
          <tr style={{ background: "#f7f7f7" }}>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>ID</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Hình ảnh</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Danh sách Thương hiệu</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {brands.map((brand) => (
            <tr key={brand.id}>
              <td style={{ padding: 12, textAlign: "center" }}>
                <Link
                  to={`/admin/brand/${brand.id}`}
                  className="btn btn-sm btn-info"
                  title="Xem chi tiết"
                  style={{ minWidth: 36, minHeight: 28, display: "inline-block", fontWeight: 600 }}
                >
                  {brand.id}
                </Link>
              </td>
              <td style={{ padding: 12, textAlign: "center" }}>
                {brand.image ? (
                  <img
                    src={getImageSrc(brand.image)}
                    alt={brand.name}
                    style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 8, boxShadow: "0 1px 4px #ccc" }}
                  />
                ) : (
                  <span style={{ color: "#aaa" }}>[Không có ảnh]</span>
                )}
              </td>
              <td style={{ padding: 12 }}>{brand.name}</td>
              <td style={{ padding: 12, textAlign: "center" }}>
                <button
                  style={{
                    background: "#ffc107", color: "#333",
                    border: "none", borderRadius: 4, padding: "6px 14px",
                    fontWeight: 600, marginRight: 8, cursor: "pointer"
                  }}
                  onClick={() => navigate(`edit/${brand.id}`)}
                >Sửa</button>
                <button
                  style={{
                    background: "#e53935", color: "#fff",
                    border: "none", borderRadius: 4, padding: "6px 14px",
                    fontWeight: 600, cursor: "pointer"
                  }}
                  onClick={() => handleDelete(brand.id)}
                >Xóa</button>
              </td>
            </tr>
          ))}
          {brands.length === 0 && (
            <tr>
              <td colSpan={4} style={{ padding: 16, textAlign: "center", color: "#888" }}>
                Không có thương hiệu nào.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default List;
