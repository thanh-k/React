import React, { useRef, useState } from 'react';
import './Header.css';
import { FaSignOutAlt } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";
import defaultAvatar from "../../assets/avatar.png";

const Header = () => {
    const navigate = useNavigate();
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    const [user, setUser] = useState(storedUser);
    const [avatarUrl, setAvatarUrl] = useState(user.avatar || defaultAvatar);
    const fileInputRef = useRef();
    const [uploading, setUploading] = useState(false);

    // Chặn truy cập nếu không phải admin
    React.useEffect(() => {
        if (!user || user.roles !== "admin") {
            navigate("/dang-nhap");
        }
    }, [user, navigate]);

    const handleAvatarClick = () => fileInputRef.current.click();

    const handleAvatarChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setUploading(true);

        const reader = new FileReader();
        reader.onload = async (ev) => {
            const base64Img = ev.target.result;
            try {
                const res = await fetch("http://localhost/PHPAPI/api/user/update.php", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ id: user.id, avatar: base64Img })
                });
                const data = await res.json();
                if (data.success) {
                    setAvatarUrl(base64Img);
                    const updatedUser = { ...user, avatar: base64Img };
                    setUser(updatedUser);
                    localStorage.setItem("user", JSON.stringify(updatedUser));
                    alert("Cập nhật avatar thành công!");
                } else {
                    alert("Lỗi: " + (data.message || "Không cập nhật được avatar!"));
                }
            } catch {
                alert("Không kết nối được server!");
            }
            setUploading(false);
        };
        reader.readAsDataURL(file);
    };

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/dang-nhap");
    };

    const username = user.username || user.name || "Admin";

    return (
        <header className="admin-header">
            <div className="header-left"></div>
            <div className="header-right">
                <div className="user-info">
                    <img
                        src={avatarUrl}
                        alt="Avatar"
                        className="admin-avatar"
                        title="Click để thay đổi ảnh đại diện"
                        onClick={handleAvatarClick}
                        style={{
                            width: 36, height: 36, borderRadius: "50%", objectFit: "cover",
                            border: "2px solid #eee", marginRight: 8, cursor: "pointer"
                        }}
                    />
                    <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        style={{ display: "none" }}
                        onChange={handleAvatarChange}
                    />
                    <span className="user-name">{username}</span>
                </div>
                <button className="logout-button" onClick={handleLogout} title="Đăng xuất" style={{marginLeft: 12}}>
                    <FaSignOutAlt /> Đăng xuất
                </button>
                {uploading && <span style={{marginLeft: 10, color: '#888'}}>Đang tải...</span>}
            </div>
        </header>
    );
}

export default Header;
