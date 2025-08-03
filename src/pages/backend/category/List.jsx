import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CategoryService from "../../../services/categoryService";

function List() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    CategoryService.getAll()
      .then(res => {
        // Ưu tiên categories, nếu không thì categorys, nếu không thì []
        let data = [];
        if (Array.isArray(res.categories)) data = res.categories;
        else if (Array.isArray(res.categorys)) data = res.categorys;
        setCategories(data);
        setLoading(false);
      })
      .catch(() => {
        setCategories([]);
        setLoading(false);
      });
  }, []);

  const getImageSrc = (image) => {
    if (!image) return "";
    if (image.startsWith("http")) return image;
    return CategoryService.CATEGORY_IMAGE_URL + image;
  };

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa danh mục này?")) {
      CategoryService.remove(id)
        .then(res => {
          if (res.success) {
            setCategories(items => items.filter(cat => cat.id !== id));
            alert("Xóa thành công!");
          } else {
            alert("Xóa thất bại: " + (res.message || "Không rõ lỗi!"));
          }
        })
        .catch(err => {
          alert("Xóa thất bại: " + err.message);
        });
    }
  };

  return (
    <div>
      <h2>Quản lý Danh mục</h2>
      <div style={{ margin: "16px 0" }}>
        <Link to="add">
          <button style={{
            background: "#1976d2", color: "#fff", border: "none",
            borderRadius: 4, padding: "8px 16px", fontWeight: 600, cursor: "pointer"
          }}>Thêm Danh Mục</button>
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
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Tên Danh Mục</th>
            <th style={{ padding: 12, borderBottom: "1px solid #eee" }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={4} style={{ padding: 16, textAlign: "center", color: "#888" }}>
                Đang tải...
              </td>
            </tr>
          ) : categories.length === 0 ? (
            <tr>
              <td colSpan={4} style={{ padding: 16, textAlign: "center", color: "#888" }}>
                Không có danh mục nào.
              </td>
            </tr>
          ) : (
            categories.map((category, idx) => (
              <tr key={category.id || idx}>
                <td style={{ padding: 12, textAlign: "center" }}>
                  <Link
                    to={`/admin/category/${category.id}`}
                    className="btn btn-sm btn-info"
                    title="Xem chi tiết"
                    style={{ minWidth: 36, minHeight: 28, display: "inline-block", fontWeight: 600 }}
                  >
                    {category.id}
                  </Link>
                </td>
                <td style={{ padding: 12, textAlign: "center" }}>
                  {category.image ? (
                    <img
                      src={getImageSrc(category.image)}
                      alt={category.name}
                      style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 8, boxShadow: "0 1px 4px #ccc" }}
                    />
                  ) : (
                    <span style={{ color: "#aaa" }}>[Không có ảnh]</span>
                  )}
                </td>
                <td style={{ padding: 12 }}>{category.name}</td>
                <td style={{ padding: 12, textAlign: "center" }}>
                  <button
                    style={{
                      background: "#ffc107", color: "#333",
                      border: "none", borderRadius: 4, padding: "6px 14px",
                      fontWeight: 600, marginRight: 8, cursor: "pointer"
                    }}
                    onClick={() => navigate(`edit/${category.id}`)}
                  >Sửa</button>
                  <button
                    style={{
                      background: "#e53935", color: "#fff",
                      border: "none", borderRadius: 4, padding: "6px 14px",
                      fontWeight: 600, cursor: "pointer"
                    }}
                    onClick={() => handleDelete(category.id)}
                  >Xóa</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default List;
