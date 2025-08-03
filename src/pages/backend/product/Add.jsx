import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductService from "../../../services/productService";
import CategoryService from "../../../services/categoryService";
import BrandService from "../../../services/brandService";

function Add() {
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [brandId, setBrandId] = useState("");
  const [detail, setDetail] = useState("");
  const [priceBuy, setPriceBuy] = useState("");     // Giá mua
  const [priceSale, setPriceSale] = useState("");   // Giá sale
  const [image, setImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    CategoryService.getAll().then(res => {
      setCategories(Array.isArray(res.categorys) ? res.categorys : []);
    });
    BrandService.getAll().then(res => {
      setBrands(Array.isArray(res.brands) ? res.brands : []);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("category_id", categoryId);
    formData.append("brand_id", brandId);
    formData.append("detail", detail);
    formData.append("price_buy", priceBuy);   // SỬA LẠI ĐÚNG FIELD
    formData.append("price_sale", priceSale); // SỬA LẠI ĐÚNG FIELD
    if (image) formData.append("image", image);

    try {
  const res = await ProductService.create(formData);
  console.log("API response:", res); // Thêm dòng này để kiểm tra
  if (res && res.success) {
    alert("Thêm sản phẩm thành công!");
    avigate('/admin/product');
  } else {
    alert("Thêm thất bại: " + (res?.message || "Không rõ lỗi!"));
  }
} catch (err) {
  alert("Thêm thất bại: " + err.message);
}
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
      <h2>Thêm Sản phẩm Mới</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tên Sản phẩm</b></label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} required style={{ width: "100%" }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Loại (Category)</b></label>
          <select value={categoryId} onChange={e => setCategoryId(e.target.value)} required style={{ width: "100%" }}>
            <option value="">-- Chọn loại --</option>
            {categories.map(cat => (
              <option value={cat.id} key={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Thương hiệu (Brand)</b></label>
          <select value={brandId} onChange={e => setBrandId(e.target.value)} required style={{ width: "100%" }}>
            <option value="">-- Chọn thương hiệu --</option>
            {brands.map(brand => (
              <option value={brand.id} key={brand.id}>{brand.name}</option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Chi tiết</b></label>
          <textarea value={detail} onChange={e => setDetail(e.target.value)} style={{ width: "100%" }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Giá mua</b></label>
          <input
            type="number"
            value={priceBuy}
            onChange={e => setPriceBuy(e.target.value)}
            style={{ width: "100%" }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Giá sale</b></label>
          <input
            type="number"
            value={priceSale}
            onChange={e => setPriceSale(e.target.value)}
            style={{ width: "100%" }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Hình ảnh</b></label>
          <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} />
        </div>
        <button type="submit" disabled={loading}
          style={{ background: "#2e7d32", color: "#fff", border: "none", borderRadius: 6, padding: "10px 28px", fontWeight: 600, fontSize: 16, cursor: "pointer" }}>
          {loading ? "Đang lưu..." : "Lưu"}
        </button>
      </form>
    </div>
  );
}
export default Add;
