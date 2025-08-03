import React, { useState, useEffect } from 'react';
import { useNavigate, NavLink, Link } from 'react-router-dom';
import { FaPhoneAlt, FaMapMarkerAlt, FaUser, FaShippingFast, FaHeadset, FaClock, FaShoppingCart, FaSearch } from 'react-icons/fa';
import { IoChevronDown } from "react-icons/io5";
import '../css/Header.css';
import logo from '../../assets/logo.png';
import { getCartTotalQty } from './cart'; // chỉnh đúng đường dẫn nếu cần

const Header = () => {
  const [keyword, setKeyword] = useState("");
  const [cartQty, setCartQty] = useState(0);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Hàm lấy user từ localStorage
  const getUser = () => {
    try {
      const u = localStorage.getItem("user");
      return u ? JSON.parse(u) : null;
    } catch {
      return null;
    }
  };

  useEffect(() => {
    setCartQty(getCartTotalQty());
    setUser(getUser());

    const onStorage = () => {
      setCartQty(getCartTotalQty());
      setUser(getUser());
    };
    window.addEventListener("storage", onStorage);

    const onFocus = () => {
      setCartQty(getCartTotalQty());
      setUser(getUser());
    };
    window.addEventListener("focus", onFocus);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/tim-kiem?kw=${encodeURIComponent(keyword)}`);
      setKeyword('');
    }
  };

  // Đăng xuất
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/dang-nhap");
  };

  return (
    <header className="new-site-header">
      {/* Thanh thông tin trên cùng */}
      <div className="header-top">
        <div className="container">
          <div className="contact-info">
            <span><FaPhoneAlt className="icon" /> Hotline: <strong>19001508</strong></span>
            <span><FaMapMarkerAlt className="icon" /> Địa chỉ: 103,Tăng Nhơn Phú,Phước Long B</span>
          </div>
          <div className="user-actions">
            {!user ? (
              <a href="/dang-nhap"><FaUser className="icon" /> Đăng nhập/Đăng ký</a>
            ) : (
              <div className="user-logged-in" style={{display: 'inline-flex', alignItems: 'center'}}>
                <FaUser className="icon" />
                <Link
                  to="/ho-so"
                  style={{
                    fontWeight: 500,
                    marginLeft: 4,
                    marginRight: 8,
                    color: "#165501",
                    textDecoration: "none"
                  }}
                  className="username-link"
                  title="Trang cá nhân"
                >
                  {user.username || user.name || "User"}
                </Link>
                <button
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#db2828',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                  onClick={handleLogout}
                  className="logout-btn"
                >
                  Đăng xuất
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Phần header chính */}
      <div className="header-main">
        <div className="container">
          <a href="/" className="logo-container">
            <img src={logo} alt="DUALEO-X Logo" />
          </a>
          <div className="support-info-blocks">
            <div className="info-block">
              <FaShippingFast className="info-icon" />
              <div>
                <p className="info-title">Miễn phí vận chuyển</p>
                <p className="info-subtitle">Bán Kính 100 km</p>
              </div>
            </div>
            <div className="info-block">
              <FaHeadset className="info-icon" />
              <div>
                <p className="info-title">Hỗ trợ 24/7</p>
                <p className="info-subtitle">Hotline: <strong>19001508</strong></p>
              </div>
            </div>
            <div className="info-block">
              <FaClock className="info-icon" />
              <div>
                <p className="info-title">Giờ làm việc</p>
                <p className="info-subtitle">T2 - T7</p>
              </div>
            </div>
          </div>
          <a href="/gio-hang" className="cart-button">
            <FaShoppingCart />
            <span>Giỏ hàng ({cartQty})</span>
          </a>
        </div>
      </div>
      {/* Thanh điều hướng và form tìm kiếm */}
      <div className="header-nav">
        <div className="container">
          <nav className="main-navigation">
            <ul>
              <li>
                <NavLink to="/" end className="nav-link">
                  Trang chủ
                </NavLink>
              </li>
              <li>
                <NavLink to="/san-pham" className="nav-link">
                  Sản phẩm <IoChevronDown />
                </NavLink>
              </li>
              <li>
                <NavLink to="/gioi-thieu" className="nav-link">
                  Giới thiệu
                </NavLink>
              </li>
              <li>
                <NavLink to="/bai-viet" className="nav-link">
                  Bài viết
                </NavLink>
              </li>
              <li>
                <NavLink to="/lien-he" className="nav-link">
                  Liên hệ
                </NavLink>
              </li>
              <li>
                <NavLink to="/chi-duong" className="nav-link">
                  Chỉ đường
                </NavLink>
              </li>
            </ul>
          </nav>
          <form className="search-container" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Tìm sản phẩm"
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
            />
            <button type="submit"><FaSearch /></button>
          </form>
        </div>
      </div>
    </header>
  );
};

export default Header;
