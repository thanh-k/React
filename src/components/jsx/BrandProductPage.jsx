// src/pages/frontend/brand/BrandProductPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../../components/ProductCard';
import BrandService from '../../services/brandService'; // thêm dòng này

const API_PRODUCT = "http://localhost/PHPAPI/api/product/read.php";

const BrandProductPage = () => {
  const { id } = useParams(); // id là brand_id từ URL
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);

  // Lấy danh sách sản phẩm theo brand_id
  useEffect(() => {
    fetch(API_PRODUCT)
      .then(res => res.json())
      .then(data => {
        const allProducts = data.products || data.product || [];
        const filtered = allProducts.filter(p => String(p.brand_id) === String(id));
        setProducts(filtered);
      });
  }, [id]);

  // Lấy danh sách brand để hiện phía trên
  useEffect(() => {
    (async () => {
      try {
        const res = await BrandService.getList(100); // lấy tối đa 100 brand
        let brandsArr = [];
        if (res.data && res.data.brands) brandsArr = res.data.brands;
        else if (res.brands) brandsArr = res.brands;
        setBrands(brandsArr);
      } catch {
        setBrands([]);
      }
    })();
  }, []);

  // Đường dẫn ảnh thương hiệu
  const getBrandImg = img =>
    img?.startsWith("http") ? img : (BrandService.IMAGE_URL || "") + (img || "");

  return (
    <div>
      <h2 className="mb-4 text-2xl font-bold text-center">Danh sách sản phẩm theo Thương hiệu</h2>
      
      {/* Thanh danh sách brand */}
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        {brands.map(brand => (
          <Link
            to={`/thuong-hieu/${brand.id}`}
            key={brand.id}
            className={`px-3 py-2 flex flex-col items-center border rounded hover:bg-blue-100 transition 
              ${String(brand.id) === String(id) ? 'bg-blue-500 text-white font-bold shadow-lg' : 'bg-white'}`}
            style={{ width: 110, textAlign: 'center', textDecoration: 'none' }}
          >
            <img
              src={getBrandImg(brand.image)}
              alt={brand.name}
              style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8, margin: "0 auto 4px" }}
            />
            <span style={{ fontSize: 14 }}>{brand.name}</span>
          </Link>
        ))}
      </div>

      {/* Danh sách sản phẩm */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
        {products.length === 0 && <div>Không có sản phẩm nào!</div>}
      </div>
    </div>
  );
};

export default BrandProductPage;
