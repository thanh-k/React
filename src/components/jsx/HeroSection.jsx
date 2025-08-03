import React, { useState, useEffect } from 'react';
import Slider from "react-slick";
import axios from 'axios';
import CategorySidebar from './CategorySidebar.jsx';
import '../css/HeroSection.css';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const HeroSection = () => {
    const [banners, setBanners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const sliderSettings = {
        dots: false,
        infinite: banners.length > 1,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
    };

    useEffect(() => {
        const fetchBanners = async () => {
            try {
                const response = await axios.get('http://localhost/PHPAPI/api/banner/read.php');
                const apiData = response.data;
                // Kiểm tra API trả về
                // console.log("Dữ liệu thực tế từ API:", apiData);

                if (apiData && Array.isArray(apiData.banners)) {
                    setBanners(apiData.banners);
                } else if (Array.isArray(apiData)) {
                    setBanners(apiData);
                } else {
                    setBanners([]);
                }
            } catch (err) {
                setError("Không thể tải danh sách banner. Vui lòng kiểm tra lại đường dẫn API hoặc backend.");
                setBanners([]);
            } finally {
                setLoading(false);
            }
        };
        fetchBanners();
    }, []);

    if (loading) {
        return (
            <section className="hero-section">
                <div className="hero-container">
                    <div className="hero-sidebar">
                        <CategorySidebar />
                    </div>
                    <div className="hero-slider-loading">
                        <p>Đang tải banner...</p>
                    </div>
                </div>
            </section>
        );
    }
    if (error) {
        return (
            <section className="hero-section">
                <div className="hero-container">
                    <div className="hero-sidebar">
                        <CategorySidebar />
                    </div>
                    <div className="hero-slider-loading">
                        <p style={{ color: 'red' }}>{error}</p>
                    </div>
                </div>
            </section>
        );
    }
    return (
        <section className="hero-section">
            <div className="hero-container">
                <div className="hero-sidebar">
                    <CategorySidebar />
                </div>
                <div className="hero-slider">
                    {banners.length > 0 ? (
                        <Slider {...sliderSettings}>
                            {banners.map(banner => (
                                <div className="slider-item" key={banner.id}>
                                    <img
                                        src={`http://localhost/PHPAPI/assets/banner/${banner.image}`}
                                        alt={banner.name || 'Banner Image'}
                                        style={{ width: "55%", objectFit: "cover", borderRadius: 12 }}
                                    />
                                </div>
                            ))}
                        </Slider>
                    ) : (
                        <div className="hero-slider-loading">
                            <p>Không có banner nào để hiển thị.</p>
                        </div>
                    )}
                </div>
                
            </div>
        </section>
    );
}

export default HeroSection;
