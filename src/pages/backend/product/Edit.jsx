import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductService, { IMAGE_URL } from "../../../services/productService";
import CategoryService from "../../../services/categoryService";
import BrandService from "../../../services/brandService";

function Edit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [brandId, setBrandId] = useState("");
  const [detail, setDetail] = useState("");
  const [priceBuy, setPriceBuy] = useState("");
  const [priceSale, setPriceSale] = useState("");
  const [image, setImage] = useState(null);
  const [oldImage, setOldImage] = useState("");
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;
    setLoadingData(true);

    Promise.all([
      CategoryService.getAll(),
      BrandService.getAll(),
      ProductService.getById(id)
    ])
      .then(([catRes, brandRes, productRes]) => {
        if (ignore) return;

        setCategories(Array.isArray(catRes.categorys) ? catRes.categorys : []);
        setBrands(Array.isArray(brandRes.brands) ? brandRes.brands : []);

        const p = productRes.product || productRes;
        setName(p.name || "");
        setCategoryId(p.category_id || "");
        setBrandId(p.brand_id || "");
        setDetail(p.detail || "");
        setPriceBuy(p.price_buy || "");
        setPriceSale(p.price_sale || "");
        setOldImage(p.thumbnail || ""); // ĐÃ SỬA
      })
      .catch(() => {
        if (!ignore) alert("Không lấy được dữ liệu sản phẩm, danh mục hoặc thương hiệu!");
      })
      .finally(() => {
        if (!ignore) setLoadingData(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("category_id", categoryId);
    formData.append("brand_id", brandId);
    formData.append("detail", detail);
    formData.append("price_buy", priceBuy);
    formData.append("price_sale", priceSale);
    if (image) formData.append("image", image);

    try {
      const res = await ProductService.update(id, formData);
      if (res?.success || res?.status === "success") {
        alert("Cập nhật sản phẩm thành công!");
        avigate('/admin/product');
      } else {
        alert("Cập nhật thất bại: " + (res.message || "Không rõ lỗi!"));
      }
    } catch (err) {
      alert("Cập nhật thất bại: " + err.message);
    }

    setLoading(false);
  };

  const renderOldImage = () => {
    if (!oldImage) return <i>Không có ảnh</i>;
    const fullUrl = oldImage.startsWith("http") ? oldImage : `${IMAGE_URL}${oldImage}`;
    return <img src={fullUrl} alt="Ảnh cũ" style={{ width: 90, margin: 4 }} />;
  };

  if (loadingData) {
    return (
      <div style={{ maxWidth: 700, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
        <h2>Chỉnh sửa Sản phẩm (ID: {id})</h2>
        <hr />
        <p>Đang tải dữ liệu...</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
      <h2>Chỉnh sửa Sản phẩm (ID: {id})</h2>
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
          <input type="number" value={priceBuy} onChange={e => setPriceBuy(e.target.value)} style={{ width: "100%" }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Giá sale</b></label>
          <input type="number" value={priceSale} onChange={e => setPriceSale(e.target.value)} style={{ width: "100%" }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Hình ảnh hiện tại:</b></label><br />
          {renderOldImage()}
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Chọn ảnh mới (nếu muốn thay)</b></label>
          <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} />
        </div>
        <button type="submit" disabled={loading}
          style={{
            background: "#2e7d32", color: "#fff", border: "none", borderRadius: 6,
            padding: "10px 28px", fontWeight: 600, fontSize: 16, cursor: "pointer"
          }}>
          {loading ? "Đang lưu..." : "Lưu thay đổi"}
        </button>
      </form>
    </div>
  );
}

export default Edit;
