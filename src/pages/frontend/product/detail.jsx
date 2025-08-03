import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { addToCart } from "../../../components/jsx/cart";
import "../../../components/css/ProductDetail.css";

const IMAGE_BASE_URL = "http://localhost/PHPAPI/assets/product/";

const ProductDetail = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [brand, setBrand] = useState(null);
  const [category, setCategory] = useState(null);
  const [suggested, setSuggested] = useState([]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    fetch(`http://localhost/PHPAPI/api/product/getRow.php?slug=${slug}`)
      .then(res => res.json())
      .then(data => {
        const prod = data.product || null;
        setProduct(prod);

        if (prod) {
          fetch(`http://localhost/PHPAPI/api/brand/read_one.php?id=${prod.brand_id}`)
            .then(res => res.json())
            .then(b => setBrand(b.brand || b));

          fetch(`http://localhost/PHPAPI/api/category/read_one.php?id=${prod.category_id}`)
            .then(res => res.json())
            .then(c => setCategory(c.category || c));

          fetch(`http://localhost/PHPAPI/api/product/getCategory.php?limit=8&category_id=${prod.category_id}`)
            .then(res => res.json())
            .then(s => {
              const list = (s.products || []).filter(x => x.slug !== slug);
              setSuggested(list);
            });
        }
      });
  }, [slug]);

  if (!product) return <div>Loading...</div>;

  // Hàm trả về link ảnh đầy đủ
  const getProductImage = img =>
    img
      ? (img.startsWith("http") ? img : IMAGE_BASE_URL + img)
      : "/no-image.png"; // Link ảnh mặc định nếu không có

  return (
    <div className="product-detail-page">
      <div className="product-detail-main">
        {/* Bên trái: Hình ảnh */}
        <div className="product-detail-image">
          <img
            src={getProductImage(product.thumbnail)}
            alt={product.name}
          />
        </div>
        {/* Bên phải: Thông tin */}
        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <div className="product-detail-prices">
            <span className="product-detail-price-old">
              {Number(product.price_buy).toLocaleString()}₫
            </span>
            <span className="product-detail-price-sale">
              {Number(product.price_sale).toLocaleString()}₫
            </span>
          </div>
          <div className="product-qty-wrap">
            <span className="product-qty-label">Số Lượng</span>
            <div className="product-qty-box">
              <button
                className="product-qty-btn"
                onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                disabled={qty <= 1}
              >-</button>
              <input
                type="number"
                className="product-qty-input"
                value={qty}
                min={1}
                onChange={e => {
                  const val = Math.max(1, Number(e.target.value));
                  setQty(val);
                }}
              />
              <button
                className="product-qty-btn"
                onClick={() => setQty(qty + 1)}
              >+</button>
            </div>
          </div>
          <div className="product-detail-actions">
            <button
              className="add-cart"
              onClick={() => {
                const prodCart = {
                  id: product.id,
                  name: product.name,
                  price: Number(product.price_sale) > 0 ? Number(product.price_sale) : Number(product.price_buy),
                  thumbnail: product.thumbnail,
                };
                addToCart(prodCart, qty);
                alert(`Đã thêm ${qty} sản phẩm vào giỏ hàng!`);
              }}
            >Thêm vào giỏ hàng</button>
            <button className="buy-now">Mua ngay</button>
          </div>
        </div>
      </div>

      {/* Bảng chi tiết */}
      <table className="product-detail-table">
        <tbody>
          <tr>
            <td>Loại</td>
            <td>{category?.name || ""}</td>
          </tr>
          <tr>
            <td>Thương hiệu</td>
            <td>{brand?.name || ""}</td>
          </tr>
          <tr>
            <td>Tên sản phẩm</td>
            <td>{product.name}</td>
          </tr>
          <tr>
            <td>Chi tiết</td>
            <td>{product.detail}</td>
          </tr>
        </tbody>
      </table>

      {/* Sản phẩm đề xuất */}
      <div className="product-suggest-wrap">
        <h2>Sản phẩm đề xuất</h2>
        <div className="product-list-grid">
          {suggested.map(item => (
            <div key={item.id} style={{ padding: 8 }}>
              <a href={`/san-pham/${item.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                <img
                  src={getProductImage(item.thumbnail)}
                  alt={item.name}
                  style={{ width: "100%", height: 180, objectFit: "contain" }}
                />
                <div style={{ margin: "8px 0", fontWeight: "bold" }}>{item.name}</div>
                <div style={{ color: "#e53935", fontWeight: "bold" }}>{Number(item.price_sale).toLocaleString()}₫</div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
