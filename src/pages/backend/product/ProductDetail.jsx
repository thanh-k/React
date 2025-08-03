import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductService from "../../../services/productService";

const IMAGE_BASE_URL = "http://localhost/PHPAPI/assets/product/";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await ProductService.getById(id);
      setProduct(res.product || res.data);
    })();
  }, [id]);

  if (!product) return <div>Đang tải dữ liệu...</div>;

  return (
    <div className="content-panel">
      <div className="page-header">
        <h2>Chi tiết Sản phẩm #{product.id}</h2>
      </div>

      <table className="admin-table detail-table">
        <tbody>
          <tr>
            <th>ID</th>
            <td>{product.id}</td>
          </tr>
          <tr>
            <th>Tên sản phẩm</th>
            <td>{product.name}</td>
          </tr>
          <tr>
            <th>Slug</th>
            <td>{product.slug}</td>
          </tr>
          <tr>
            <th>Giá mua</th>
            <td>{Number(product.price_buy).toLocaleString()}₫</td>
          </tr>
          <tr>
            <th>Giá bán</th>
            <td>{Number(product.price_sale).toLocaleString()}₫</td>
          </tr>
          <tr>
            <th>Số lượng</th>
            <td>{product.qty}</td>
          </tr>
          <tr>
            <th>Trạng thái</th>
            <td>{product.status === "1" ? "Hiển thị" : "Ẩn"}</td>
          </tr>
          <tr>
            <th>Chi tiết</th>
            <td>{product.detail}</td>
          </tr>
          <tr>
            <th>Mô tả</th>
            <td>{product.description}</td>
          </tr>
          <tr>
            <th>Hình ảnh</th>
            <td>
              {product.thumbnail ? (
                <img
                  src={IMAGE_BASE_URL + product.thumbnail}
                  alt={product.name}
                  width={120}
                  style={{ borderRadius: 8, boxShadow: '0 2px 8px #ddd' }}
                />
              ) : (
                <span>Không có hình ảnh</span>
              )}
            </td>
          </tr>
          <tr>
            <th>Ngày tạo</th>
            <td>{product.created_at ? new Date(product.created_at).toLocaleString() : '---'}</td>
          </tr>
          <tr>
            <th>Cập nhật lần cuối</th>
            <td>{product.updated_at ? new Date(product.updated_at).toLocaleString() : '---'}</td>
          </tr>
        </tbody>
      </table>

      <div className="mt-3">
        <Link to="/admin/product" className="btn btn-secondary">
          Danh sách sản phẩm
        </Link>
      </div>
    </div>
  );
};

export default ProductDetail;
