import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';
import { 
    FaTachometerAlt, FaReceipt, FaRegImage, FaTags, FaClipboardList, 
    FaEnvelope, FaBars, FaBoxOpen, FaNewspaper, FaTh, FaUserFriends
} from 'react-icons/fa';

const Sidebar = () => {
    // Lấy user từ localStorage
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const adminName =  user.name || "Admin";

    return (
        <div className="sidebar">
            <div className="sidebar-brand">
                <a href="/admin">
                    <h2>
                        <FaTachometerAlt /> {adminName}
                    </h2>
                </a>
            </div>

            <nav className="sidebar-nav">
                <ul>
                    <li>
                        <NavLink to="/admin" end>
                            <FaTachometerAlt className="nav-icon" /> Trang chủ
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/banner">
                            <FaRegImage className="nav-icon" /> Banner
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/brand">
                            <FaTags className="nav-icon" /> Thương hiệu
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/category">
                            <FaClipboardList className="nav-icon" /> Danh mục
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/contact">
                            <FaEnvelope className="nav-icon" /> Liên hệ
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/menu">
                            <FaBars className="nav-icon" /> Menu
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/product">
                            <FaBoxOpen className="nav-icon" /> Sản phẩm
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/post">
                            <FaNewspaper className="nav-icon" /> Bài viết
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/topic">
                            <FaTh className="nav-icon" /> Chủ đề bài viết
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/user">
                            <FaUserFriends className="nav-icon" /> Thành viên
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/order">
                            <FaReceipt className="nav-icon" /> Đơn hàng
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </div>
    );
}

export default Sidebar;
