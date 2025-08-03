import React from 'react';
import { Link } from 'react-router-dom';
import { addToCart, getCart } from '../components/jsx/cart';

const IMAGE_BASE_URL = "http://localhost/PHPAPI/assets/product/";

const ProductCard = ({ product }) => {
  const getProductImage = img =>
    img
      ? (img.startsWith("http") ? img : IMAGE_BASE_URL + img)
      : "/no-image.png";

    // Hàm xử lý thêm vào giỏ hàng
  const handleAddToCart = () => {
    const realProduct = {
        id: product.id,
        name: product.name || product.title,
        price: Number(product.price_sale) > 0 ? Number(product.price_sale) : Number(product.price_buy),
        thumbnail: product.thumbnail
    };
    console.log("Đang thêm:", realProduct);
    addToCart(realProduct, 1);
    console.log("Cart sau khi thêm:", getCart());
    alert("Đã thêm vào giỏ hàng!");
};
  // Chuyển giá sang số
  const priceBuy = Number(product.price_buy);
  const priceSale = Number(product.price_sale);

  return (
    <div className="product-card-zoom bg-white rounded-lg shadow p-4 relative">
      <Link to={'/san-pham/' + product.slug}>
        <img
          src={getProductImage(product.thumbnail)}
          alt={product.name || 'Sản phẩm'}
          className="w-full h-40 object-contain mb-4"
        />
      </Link>

      <h3 className="text-lg font-semibold">
        <Link to={`/san-pham/${product.slug}`}>
          {product.name}
        </Link>
      </h3>

      <p className="text-sm text-gray-600">
        {product.description || 'Mô tả đang cập nhật...'}
      </p>

      <Link
        to={`/san-pham/${product.slug}`}
        className="text-red-500 text-sm mt-1 block"
      >
        Xem thêm
      </Link>

      <p className="text-sm mt-2">Giá chỉ từ</p>
      <div>
        {priceSale && priceSale > 0 && priceSale < priceBuy ? (
          <>
            <span className="text-gray-500 line-through mr-2">
              {priceBuy.toLocaleString()}đ
            </span>
            <span className="text-red-600 font-bold text-lg">
              {priceSale.toLocaleString()}đ
            </span>
          </>
        ) : priceBuy ? (
          <span className="text-red-600 font-bold text-lg">
            {priceBuy.toLocaleString()}đ
          </span>
        ) : (
          <span className="text-red-600 font-bold text-lg">Đang cập nhật</span>
        )}
      </div>

      <button
        className="bg-green-600 text-white px-4 py-1 rounded mt-2"
        onClick={handleAddToCart}
      >
        Thêm
      </button>
    </div>
  );
};
export default ProductCard;
