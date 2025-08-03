import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ContactService from "../../../services/contactService";

function Edit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;
    setLoadingData(true);
    ContactService.getById(id)
      .then(res => {
        // Đảm bảo lấy đúng object dữ liệu (hỗ trợ cả {contact:{...}} hoặc {...})
        console.log("API contact getById trả về:", res);
        const c = res.contact || res;
        if (!ignore) {
          setName(c.name || "");
          setEmail(c.email || "");
          setPhone(c.phone || "");
          setTitle(c.title || "");
          setContent(c.content || "");
        }
      })
      .catch(() => {
        if (!ignore) alert("Không lấy được dữ liệu liên hệ!");
      })
      .finally(() => {
        if (!ignore) setLoadingData(false);
      });
    return () => { ignore = true };
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("title", title);
    formData.append("content", content);

    try {
      const res = await ContactService.update(id, formData);
      if ((res && res.success) || (res && res.status === "success")) {
        alert("Cập nhật liên hệ thành công!");
        avigate('/admin/contact');
      } else {
        alert("Cập nhật thất bại: " + (res.message || "Không rõ lỗi!"));
      }
    } catch (err) {
      alert("Cập nhật thất bại: " + err.message);
    }
    setLoading(false);
  };

  if (loadingData) {
    return (
      <div style={{ maxWidth: 600, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
        <h2>Chỉnh sửa Liên hệ (ID: {id})</h2>
        <hr />
        <p>Đang tải dữ liệu...</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
      <h2>Chỉnh sửa Liên hệ (ID: {id})</h2>
      <hr />
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tên</b></label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Email</b></label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Phone</b></label>
          <input type="text" value={phone} onChange={e => setPhone(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tiêu đề</b></label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Nội dung</b></label>
          <textarea value={content} onChange={e => setContent(e.target.value)} required style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4, minHeight: 80 }} />
        </div>
        <button type="submit" disabled={loading || loadingData}
          style={{
            background: "#2e7d32", color: "#fff", border: "none", borderRadius: 6,
            padding: "10px 28px", fontWeight: 600, fontSize: 16, cursor: "pointer"
          }}>{loading ? "Đang lưu..." : "Lưu thay đổi"}</button>
      </form>
    </div>
  );
}

export default Edit;
