import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../../components/ProductCard';
import CategorySidebar from './CategorySidebar';

const API_PRODUCT = "http://localhost/PHPAPI/api/product/read.php";
const API_CATEGORY = "http://localhost/PHPAPI/api/category/read.php";

const CategoryProductPage = () => {
  const { slug } = useParams(); // dùng :slug trên route
  const [products, setProducts] = useState([]);
  const [categoryId, setCategoryId] = useState(null);

  useEffect(() => {
    // Lấy ra category_id từ slug
    fetch(API_CATEGORY)
      .then(res => res.json())
      .then(data => {
        const arr = data.categories || data.categorys || [];
        const found = arr.find(c => c.slug === slug);
        if (found) setCategoryId(found.id);
      });
  }, [slug]);

  useEffect(() => {
    if (!categoryId) return;
    fetch(API_PRODUCT)
      .then(res => res.json())
      .then(data => {
        const allProducts = data.products || data.product || [];
        const filtered = allProducts.filter(p => String(p.category_id) === String(categoryId));
        setProducts(filtered);
      });
  }, [categoryId]);

  return (
    <div style={{ display: 'flex', gap: 24 }}>
      <div>
        <CategorySidebar />
      </div>
      <div style={{ flex: 1 }}>
        <h2>Danh sách sản phẩm</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
          {products.length === 0 && <div>Không có sản phẩm nào!</div>}
        </div>
      </div>
    </div>
  );
};

export default CategoryProductPage;
