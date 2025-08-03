import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

import '../css/Footer.css'; 

const Footer = () => {
  return (
    <footer className="new-site-footer">
      <div className="footer-main-content">
        {/* Column 1: Liên hệ */}
        <div className="footer-column">
          <h3>LIÊN HỆ</h3>
          <p>
            Chúng tôi chuyên cung cấp các sản phẩm thực phẩm sạch an toàn cho sức khỏe con người
          </p>
          <ul className="contact-list">
            <li>
              <FaMapMarkerAlt className="contact-icon" />
              <span>103,Tăng Nhơn Phú,Phước Long B</span>
            </li>
            <li>
              <FaPhoneAlt className="contact-icon" />
              <div>
                <a href="tel:19006750">19001508</a>
                <p className="working-hours">Thứ 2 – Chủ nhật: 6:00 – 22:00</p>
              </div>
            </li>
            <li>
              <FaEnvelope className="contact-icon" />
              <a href="mailto:support@sapo.vn">test.com.vn</a>
            </li>
          </ul>
        </div>

        {/* Column 2: Danh mục */}
        <div className="footer-column">
          <h3>DANH MỤC</h3>
          <ul className="link-list">
            <li><a href="/">Trang chủ</a></li>
            <li><a href="/san-pham">Sản phẩm</a></li>
            <li><a href="/gioi-thieu">Giới thiệu</a></li>
            <li><a href="/tin-tuc">Tin tức</a></li>
            <li><a href="/lien-he">Liên hệ</a></li>
            <li><a href="/chi-duong">Chỉ đường</a></li>
          </ul>
        </div>

        {/* Column 3: Hỗ trợ khách hàng */}
        <div className="footer-column">
          <h3>HỖ TRỢ KHÁCH HÀNG</h3>
          <ul className="link-list">
            <li><a href="/">Trang chủ</a></li>
            <li><a href="/san-pham">Sản phẩm</a></li>
            <li><a href="/gioi-thieu">Giới thiệu</a></li>
            <li><a href="/tin-tuc">Tin tức</a></li>
            <li><a href="/lien-he">Liên hệ</a></li>
            <li><a href="/chi-duong">Chỉ đường</a></li>
          </ul>
        </div>

        {/* Column 4: Kết nối */}
        <div className="footer-column">
          <h3>KẾT NỐI VỚI K_Thanh</h3>
          <ul className="link-list">
            <li><a href="/">Trang chủ</a></li>
            <li><a href="/san-pham">Sản phẩm</a></li>
            <li><a href="/gioi-thieu">Giới thiệu</a></li>
            <li><a href="/tin-tuc">Tin tức</a></li>
            <li><a href="/lien-he">Liên hệ</a></li>
            <li><a href="/chi-duong">Chỉ đường</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-copyright-bar">
        <div className="copyright-content">
          <p className="copyright-text">
            © Bản quyền thuộc về <b>K.Thanh</b> | Cung cấp bởi <a href="https://www.facebook.com/xuanthanh.kieu.338" target="_blank" rel="noopener noreferrer"><b>K.Thanh</b></a>
          </p>
          <nav className="copyright-links">
            <ul>
                <li><a href="/">Trang chủ</a></li>
                <li><a href="/san-pham">Sản phẩm</a></li>
                <li><a href="/gioi-thieu">Giới thiệu</a></li>
                <li><a href="/tin-tuc">Tin tức</a></li>
                <li><a href="/lien-he">Liên hệ</a></li>
                <li><a href="/chi-duong">Chỉ đường</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;