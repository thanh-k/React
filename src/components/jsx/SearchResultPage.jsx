import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../../components/ProductCard';

const API_PRODUCT = "http://localhost/PHPAPI/api/product/read.php";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const SearchResultPage = () => {
  const query = useQuery();
  const keyword = query.get('kw') || "";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!keyword.trim()) return setProducts([]);
    setLoading(true);
    fetch(API_PRODUCT)
      .then(res => res.json())
      .then(data => {
        const arr = data.products || data.product || [];
        const filtered = arr.filter(p =>
          (p.name && p.name.toLowerCase().includes(keyword.toLowerCase())) ||
          (p.description && p.description.toLowerCase().includes(keyword.toLowerCase()))
        );
        setProducts(filtered);
      })
      .finally(() => setLoading(false));
  }, [keyword]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">
        Kết quả tìm kiếm: "{keyword}"
      </h1>
      {loading ? (
        <div>Đang tải...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
          {products.length === 0 ? (
            <div>Không tìm thấy sản phẩm nào phù hợp!</div>
          ) : (
            products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default SearchResultPage;
