import React, { useEffect, useState } from "react";
import ProductCard from "../../../components/ProductCard"; 
import "../../../components/css/ProductList.css";

const API_URL = "http://localhost/PHPAPI/api/product/read.php?page=1&limit=1000";
const CATEGORY_API = "http://localhost/PHPAPI/api/category/read.php";
const BRAND_API = "http://localhost/PHPAPI/api/brand/read.php";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [filterProducts, setFilterProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");

  // Fetch dữ liệu
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products || []);
        setFilterProducts(data.products || []);
      });
   fetch(CATEGORY_API)
  .then((res) => res.json())
  .then((data) => {
    console.log("CATEGORY RAW DATA:", data);
    setCategories(data.categorys || []);
  });
    fetch(BRAND_API)
      .then((res) => res.json())
      .then((data) => setBrands(data.brands || []));
  }, []);

  // Lọc
  useEffect(() => {
    let filtered = products;
    if (selectedCategory) filtered = filtered.filter(p => String(p.category_id) === String(selectedCategory));
    if (selectedBrand) filtered = filtered.filter(p => String(p.brand_id) === String(selectedBrand));
    setFilterProducts(filtered);
  }, [selectedCategory, selectedBrand, products]);

  // TEST LOG RA ĐỂ CHECK
  console.log("categories render:", categories);

  return (
    <div>
      <h2 style={{ margin: "30px 0 10px 30px" }}>Tất Cả Sản Phẩm</h2>
      <div className="product-filters" style={{
        display: "flex", gap: 16, margin: "0 0 20px 30px", alignItems: "center"
      }}>
        <span>Loại sản phẩm:</span>
        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
          style={{ padding: 6, borderRadius: 6, border: "1px solid #ddd" }}
        >
          <option value="">Tất cả loại sản phẩm</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        <span>Thương hiệu:</span>
        <select
          value={selectedBrand}
          onChange={e => setSelectedBrand(e.target.value)}
          style={{ padding: 6, borderRadius: 6, border: "1px solid #ddd" }}
        >
          <option value="">Tất cả thương hiệu</option>
          {brands.map(brand => (
            <option key={brand.id} value={brand.id}>
              {brand.name}
            </option>
          ))}
        </select>
        {(selectedCategory || selectedBrand) &&
          <button onClick={() => { setSelectedCategory(""); setSelectedBrand(""); }}
            style={{ padding: "6px 14px", border: "none", borderRadius: 6, background: "#eee", cursor: "pointer" }}
          >Reset</button>
        }
      </div>
      <div className="product-list-grid">
        {filterProducts.length > 0 ? filterProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        )) : (
          <div style={{ padding: 40, color: "#888" }}>Không có sản phẩm.</div>
        )}
      </div>
    </div>
  );
};

export default ProductPage;
