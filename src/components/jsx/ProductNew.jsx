import React, { useEffect, useState } from 'react';
import ProductCard from '../../components/ProductCard';
import ProductService from '../../services/productService';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../css/ProductNew_Sale.css';

const NextArrow = ({ onClick }) => (
  <div className="slick-arrow slick-next" onClick={onClick}>➡</div>
);

const PrevArrow = ({ onClick }) => (
  <div className="slick-arrow slick-prev" onClick={onClick}>⬅</div>
);

const ProductNew = () => {
  const [products, setProducts] = useState([]);

useEffect(() => {
  (async () => {
    const result = await ProductService.getNew(6);
    console.log("🟢 Sản phẩm mới:", result); // Thêm dòng này
    setProducts(result);
  })();
}, []);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } }
    ]
  };

  return (
    <div className='container mx-auto px-4'>
      <h1 className='text-3xl py-4'>SẢN PHẨM MỚI</h1>
      <Slider {...settings}>
        {products.map((product, index) => (
          <div key={index}>
            <ProductCard product={product} type="new" />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ProductNew;
