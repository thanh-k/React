import React, { useEffect, useState } from 'react';
import BrandService from '../../services/brandService';
import BrandCard from '../../components/BrandCard';
import { Link } from 'react-router-dom';

const BrandList = () => {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const response = await BrandService.getList(10);
        let brandsArr = [];
        if (response.data && response.data.brands) {
          brandsArr = response.data.brands;
        } else if (response.brands) {
          brandsArr = response.brands;
        }
        setBrands(brandsArr);
      } catch (error) {
        setBrands([]);
      }
    })();
  }, []);

  if (!brands || brands.length === 0) {
    return <p className="text-center mt-8">Không có thương hiệu nào.</p>;
  }

  return (
    <section className="brand-list container mx-auto px-4">
      <h1 className='text-3xl py-4'>Thương Hiệu</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {brands.map((brand, index) => (
          <Link 
            key={brand.id || index} 
            to={`/thuong-hieu/${brand.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <BrandCard brand={brand} />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default BrandList;
