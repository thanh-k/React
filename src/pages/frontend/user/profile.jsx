import React, { useState, useRef } from "react";
import axios from "axios";
import defaultAvatar from "../../../assets/avatar.png";
import "./Profile.css";

const Profile = () => {
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
  const [user, setUser] = useState(storedUser);
  const [avatarUrl, setAvatarUrl] = useState(user.avatar || defaultAvatar);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user.name || "",
    email: user.email || "",
    phone: user.phone || "",
    address: user.address || ""
  });
  const fileInputRef = useRef();
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Đổi avatar
  const handleAvatarClick = () => {
    fileInputRef.current.click();
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setMessage("");
    setUploading(true);

    const reader = new FileReader();
    reader.onload = async (ev) => {
      const base64Img = ev.target.result;
      try {
        const res = await axios.post(
          "http://localhost/PHPAPI/api/user/update.php",
          {
            id: user.id,
            avatar: base64Img
          }
        );
        if (res.data.success) {
          setAvatarUrl(base64Img);
          const updatedUser = { ...user, avatar: base64Img };
          setUser(updatedUser);
          localStorage.setItem("user", JSON.stringify(updatedUser));
          setMessage("Cập nhật ảnh đại diện thành công!");
        } else {
          setMessage("Lỗi: " + (res.data.message || "Cập nhật thất bại!"));
        }
      } catch (err) {
        setMessage("Không kết nối được server!");
      }
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  // Xử lý form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage("");
  };

  // Ấn nút "Lưu"
  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const res = await axios.post(
        "http://localhost/PHPAPI/api/user/update.php",
        {
          id: user.id,
          name: form.name,
          email: form.email,
          phone: form.phone,
          address: form.address,
          username: user.username,
          roles: user.roles,
        }
      );
      if (res.data.success) {
        const updatedUser = { ...user, ...form };
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setEditing(false);
        setMessage("Cập nhật thông tin thành công!");
      } else {
        setMessage("Lỗi: " + (res.data.message || "Cập nhật thất bại!"));
      }
    } catch (err) {
      setMessage("Không kết nối được server!");
    }
    setSaving(false);
  };

  // Ấn "Hủy"
  const handleCancel = () => {
    setForm({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      address: user.address || ""
    });
    setEditing(false);
    setMessage("");
  };

  return (
    <div className="profile-container">
      <div className="profile-avatar">
        <img
          src={avatarUrl}
          alt="Avatar"
          className="avatar-img"
          onClick={handleAvatarClick}
          title="Click để đổi ảnh đại diện"
          style={{ cursor: "pointer" }}
        />
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleAvatarChange}
        />
        {uploading && <div style={{ marginTop: 8 }}>Đang tải lên...</div>}
        {message && (
          <div style={{ marginTop: 8, color: message.includes("thành công") ? "green" : "red" }}>
            {message}
          </div>
        )}
      </div>
      <div className="profile-table">
        {!editing ? (
          <>
            <table>
              <tbody>
                <tr>
                  <td><b>Tên</b></td>
                  <td>{user.name}</td>
                </tr>
                <tr>
                  <td><b>Email</b></td>
                  <td>{user.email}</td>
                </tr>
                <tr>
                  <td><b>Số điện thoại</b></td>
                  <td>{user.phone}</td>
                </tr>
                <tr>
                  <td><b>Địa chỉ</b></td>
                  <td>{user.address}</td>
                </tr>
              </tbody>
            </table>
            <button className="edit-btn" onClick={() => setEditing(true)} style={{ marginTop: 14 }}>
              Sửa thông tin
            </button>
          </>
        ) : (
          <form onSubmit={handleSave}>
            <table>
              <tbody>
                <tr>
                  <td><b>Tên</b></td>
                  <td>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </td>
                </tr>
                <tr>
                  <td><b>Email</b></td>
                  <td>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </td>
                </tr>
                <tr>
                  <td><b>Số điện thoại</b></td>
                  <td>
                    <input
                      type="text"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </td>
                </tr>
                <tr>
                  <td><b>Địa chỉ</b></td>
                  <td>
                    <input
                      type="text"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
            <button type="submit" className="save-btn" disabled={saving} style={{ marginRight: 12 }}>
              {saving ? "Đang lưu..." : "Lưu"}
            </button>
            <button type="button" onClick={handleCancel} className="cancel-btn">
              Hủy
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;
