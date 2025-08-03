import React, { useState, useEffect } from "react";
import axios from "axios";
import { getCart, clearCart } from "../../../components/jsx/cart";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost/PHPAPI/api";

function CheckoutPage() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState({});
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    setUser(storedUser);
    setForm({
      name: storedUser.name || "",
      email: storedUser.email || "",
      phone: storedUser.phone || "",
      address: storedUser.address || ""
    });
    setCart(getCart());
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOrder = async (e) => {
    e.preventDefault();
    if (!cart.length) {
      setMessage("Giỏ hàng đang trống!");
      return;
    }
    setLoading(true);
    setMessage("");

    try {
      // Gửi đơn hàng (không gửi total)
      const orderRes = await axios.post(`${API_URL}/order/create.php`, {
        user_id: user.id,
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        status: 0
      }, {
        headers: { "Content-Type": "application/json" }
      });

      console.log("📦 Order response:", orderRes.data);

      if (!orderRes.data.success) {
        throw new Error(orderRes.data.message || "Không tạo được đơn hàng!");
      }

      const orderId = orderRes.data.id || orderRes.data.order_id;
      if (!orderId) {
        throw new Error("Không lấy được mã đơn hàng!");
      }

      // Gửi từng item chi tiết
      for (let item of cart) {
        const amount = item.qty * item.price - (item.discount || 0);
        const detailRes = await axios.post(`${API_URL}/orderdetail/create.php`, {
          order_id: orderId,
          product_id: item.id,
          qty: item.qty,
          price: item.price,
          discount: item.discount || 0,
          amount: amount
        }, {
          headers: { "Content-Type": "application/json" }
        });

        if (!detailRes.data.success) {
          throw new Error(`Chi tiết lỗi: ${detailRes.data.message}`);
        }
      }

      setMessage("Đặt hàng thành công!");
      clearCart();
      setTimeout(() => navigate("/"), 1800);
    } catch (err) {
      let detail = "";
      if (err.response) {
        detail = err.response.data?.message || JSON.stringify(err.response.data);
      } else if (err.request) {
        detail = "Không thể kết nối đến máy chủ!";
      } else {
        detail = err.message;
      }
      console.error("🔥 FULL ERROR:", detail);
      setMessage("Lỗi: " + detail);
    } finally {
      setLoading(false);
    }
  };

  if (!user?.id) return <div style={{ padding: 32 }}>Bạn cần đăng nhập để đặt hàng.</div>;

  return (
    <div style={{ maxWidth: 600, margin: "30px auto", background: "#fff", padding: 24, borderRadius: 12 }}>
      <h2>Xác nhận đơn hàng</h2>
      <form onSubmit={handleOrder}>
        {["name", "email", "phone", "address"].map(field => (
          <div style={{ marginBottom: 14 }} key={field}>
            <label><b>{field.charAt(0).toUpperCase() + field.slice(1)}</b></label>
            <input
              type={field === "email" ? "email" : "text"}
              name={field}
              value={form[field]}
              onChange={handleChange}
              required
              style={{ width: "100%" }}
            />
          </div>
        ))}

        <div style={{ margin: "22px 0 10px" }}>
          <b>Giỏ hàng:</b>
          <table style={{ width: "100%", marginTop: 8, borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f6f6f6" }}>
                <th style={{ textAlign: "left" }}>Sản phẩm</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Thành tiền</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.price.toLocaleString()}₫</td>
                  <td>{item.qty}</td>
                  <td>{(item.price * item.qty).toLocaleString()}₫</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ textAlign: "right", marginTop: 12, fontWeight: 600 }}>
            Tổng cộng: <span style={{ color: "#dc2626" }}>{total.toLocaleString()}₫</span>
          </div>
        </div>

        <button type="submit" disabled={loading} style={{
          background: "#ea580c", color: "#fff", padding: "10px 32px", borderRadius: 8,
          fontSize: 18, fontWeight: 600, border: "none"
        }}>
          {loading ? "Đang gửi..." : "Xác nhận đặt hàng"}
        </button>

        {message && (
          <div style={{ marginTop: 16, color: message.includes("thành công") ? "green" : "red" }}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
}

export default CheckoutPage;
