import React, { useEffect, useState } from "react";
import { getCart, updateCart, removeFromCart, clearCart } from "../../../components/jsx/cart";
import { Link, useNavigate } from "react-router-dom";

const CartPage = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setCart(getCart());

    const onStorage = () => setCart(getCart());
    window.addEventListener("storage", onStorage);

    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Thay đổi số lượng
  const handleChangeQty = (id, qty) => {
    if (qty <= 0) {
      if (window.confirm("Bạn muốn xóa sản phẩm này khỏi giỏ hàng?")) {
        removeFromCart(id);
        setCart(getCart());
      }
      return;
    }
    updateCart(id, qty);
    setCart(getCart());
  };

  // Xóa sản phẩm khỏi giỏ
  const handleRemove = (id) => {
    if (window.confirm("Bạn chắc chắn muốn xóa sản phẩm này?")) {
      removeFromCart(id);
      setCart(getCart());
    }
  };

  // Xóa hết giỏ hàng
  const handleClear = () => {
    if (window.confirm("Bạn muốn xóa toàn bộ giỏ hàng?")) {
      clearCart();
      setCart([]);
    }
  };

  // Kiểm tra đăng nhập trước khi thanh toán
  const handleCheckout = () => {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!user || !user.id) {
      alert("Vui lòng đăng nhập trước khi thanh toán!");
      navigate("/dang-nhap");
    } else {
      navigate("/thanh-toan");
    }
  };

  // Tổng tiền
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  if (!cart.length)
    return (
      <div style={{ padding: 32, textAlign: "center" }}>
        Giỏ hàng của bạn đang trống.
      </div>
    );

  return (
    <div style={{ maxWidth: 800, margin: "auto", padding: 24 }}>
      <h2>Giỏ hàng của bạn</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f4f4f4" }}>
            <th style={{ textAlign: "left" }}>Sản phẩm</th>
            <th>Giá</th>
            <th>Số lượng</th>
            <th>Thành tiền</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item.id}>
              <td>
                <img
                  src={item.thumbnail || "/no-image.png"}
                  alt=""
                  style={{
                    width: 50,
                    marginRight: 8,
                    verticalAlign: "middle",
                  }}
                />
                {item.name}
              </td>
              <td>{item.price?.toLocaleString()}₫</td>
              <td>
                <input
                  type="number"
                  min={1}
                  value={item.qty}
                  style={{ width: 60 }}
                  onChange={(e) =>
                    handleChangeQty(item.id, Number(e.target.value))
                  }
                />
              </td>
              <td>{(item.price * item.qty)?.toLocaleString()}₫</td>
              <td>
                <button
                  onClick={() => handleRemove(item.id)}
                  style={{
                    color: "red",
                    border: "none",
                    background: "none",
                  }}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3 style={{ marginTop: 20 }}>
        Tổng cộng: {total.toLocaleString()}₫
      </h3>
      <div style={{ marginTop: 20 }}>
        <button
          style={{
            background: "#dc2626",
            color: "#fff",
            borderRadius: 8,
            padding: "8px 28px",
            fontSize: 17,
          }}
          onClick={handleCheckout}
        >
          Tính tiền
        </button>
        <button style={{ marginLeft: 12 }} onClick={handleClear}>
          Xóa tất cả
        </button>
      </div>
    </div>
  );
};

export default CartPage;
