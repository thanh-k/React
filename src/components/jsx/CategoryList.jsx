import React, { useEffect, useState } from 'react';
import ProductCategory from './ProductCategory';
import CategoryService from '../../services/categoryService';
const CategoryList = () => {
  const [categorys, setCategorys] = useState([]);

  useEffect(() => {
    (async () => {
      const result = await CategoryService.getList(0, 10);
      setCategorys(result);
    })();
  }, []);

  return (
    <>
      {categorys && categorys.length > 0 && categorys.map((category, index) => {
        return <ProductCategory key={index} category={category} />;
      })}
    </>
  );
};

export default CategoryList;
