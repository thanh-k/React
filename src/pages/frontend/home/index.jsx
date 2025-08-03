import React from 'react';
import HeroSection from '../../../components/jsx/HeroSection';
import ProductNew from '../../../components/jsx/ProductNew';
import ProductSale from '../../../components/jsx/ProductSale';
import CategoryList from '../../../components/jsx/CategoryList';
import BrandList from '../../../components/jsx/BrandList';
import LatestPosts from '../../../components/jsx/LatestPosts';
// Dữ liệu sản

const HomePage = () => {
    return (
        <div>
            <HeroSection />
            {/* Các section nội dung khác của trang chủ */}
            {/* Sản phẩm mới */}
            <ProductNew />
            {/* Sản phẩm khuyến mãi */}
            <ProductSale />
            <CategoryList/>
            <BrandList/>
            <LatestPosts limit={3} />
            <br/>
        </div>
    );
};

export default HomePage;