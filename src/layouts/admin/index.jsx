import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Footer from './Footer';
import Header from './Header';
import './AdminLayout.css'; 
import '../../assets/css/AdminPages.css';


const AdminLayout = () => {
    return (
        <div className="admin-layout">
            <Sidebar/>
            <div className="admin-main">
                <Header/>
                <div className="admin-content">
                    <Outlet/>
                </div>
                <Footer/>
            </div>
        </div>
    )
}

export default AdminLayout;