import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MenuService from "../../../services/menuService";

function Edit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;
    setLoadingData(true);
    MenuService.getById(id)
      .then(res => {
        // Chuẩn hóa object: API trả về {menu:{...}} hoặc {...}
        console.log("API menu getById trả về:", res);
        const m = res.menu || res;
        if (!ignore) {
          setName(m.name || "");
          setPosition(m.position || "");
          setDescription(m.description || "");
        }
      })
      .catch(() => {
        if (!ignore) alert("Không lấy được dữ liệu menu!");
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
    formData.append("position", position);
    formData.append("description", description);

    try {
      const res = await MenuService.update(id, formData);
      if ((res && res.success) || (res && res.status === "success")) {
        alert("Cập nhật menu thành công!");
        avigate('/admin/menu');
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
        <h2>Chỉnh sửa Menu (ID: {id})</h2>
        <hr />
        <p>Đang tải dữ liệu...</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", background: "#fff", padding: 24, borderRadius: 12 }}>
      <h2>Chỉnh sửa Menu (ID: {id})</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 18 }}>
          <label><b>Tên Menu</b></label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Loại (Position)</b></label>
          <input
            type="text"
            value={position}
            onChange={e => setPosition(e.target.value)}
            required
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4 }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label><b>Miêu tả</b></label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #ccc", marginTop: 4, minHeight: 60 }}
          />
        </div>
        <button
          type="submit"
          disabled={loading || loadingData}
          style={{
            background: "#2e7d32", color: "#fff", border: "none", borderRadius: 6,
            padding: "10px 28px", fontWeight: 600, fontSize: 16, cursor: "pointer"
          }}
        >
          {loading ? "Đang lưu..." : "Lưu thay đổi"}
        </button>
      </form>
    </div>
  );
}

export default Edit;
