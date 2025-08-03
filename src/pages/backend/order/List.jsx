import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost/PHPAPI/api";

const statusLabel = (status) =>
  status === "1" || status === 1 ? (
    <span style={{ color: "green", fontWeight: 600 }}>Đã xác nhận</span>
  ) : (
    <span style={{ color: "red", fontWeight: 600 }}>Chưa xác nhận</span>
  );

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [orderDetailMap, setOrderDetailMap] = useState({});
  const [productMap, setProductMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(""); // Thông báo

  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);

    const orderRes = await axios.get(`${API_URL}/order/read.php`);
    const ordersData = orderRes.data.data || orderRes.data.orders || [];

    const orderDetailRes = await axios.get(`${API_URL}/orderdetail/read.php`);
    const orderDetails = orderDetailRes.data.data || orderDetailRes.data.orderdetails || [];

    const odMap = {};
    orderDetails.forEach((item) => {
      if (!odMap[item.order_id]) odMap[item.order_id] = [];
      odMap[item.order_id].push(item);
    });
    setOrderDetailMap(odMap);

    const productRes = await axios.get(`${API_URL}/product/read.php?page=1&limit=999`);
    const products = productRes.data.products || [];
    const pdMap = {};
    products.forEach((item) => (pdMap[item.id] = item));
    setProductMap(pdMap);

    setOrders(ordersData);
    setLoading(false);
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa đơn hàng này?")) return;
    try {
      await axios.post(`${API_URL}/order/delete.php?id=${id}`);
      setOrders((prev) => prev.filter((order) => order.id !== id));
      setMessage("Xóa thành công!");
      setTimeout(() => setMessage(""), 2000);
    } catch (e) {
      setMessage("Xóa thất bại!");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // Trải phẳng dòng để mỗi sản phẩm một dòng
  const flatOrderRows = [];
  orders.forEach((order) => {
    const odList = orderDetailMap[order.id] || [];
    if (odList.length === 0) {
      flatOrderRows.push({
        ...order,
        product_name: "(Không có sản phẩm)",
        qty: "",
        price: "",
        discount: "",
        amount: "",
        od_id: `none_${order.id}`,
      });
    } else {
      odList.forEach((od) => {
        flatOrderRows.push({
          ...order,
          product_name: productMap[od.product_id]?.name || "?",
          qty: od.qty,
          price: od.price,
          discount: od.discount,
          amount: od.amount,
          od_id: od.id,
        });
      });
    }
  });

  return (
    <div className="order-list-page">
      <h2>Quản lý đơn hàng</h2>
      {message && (
        <div className={`alert ${message.includes("thành công") ? "alert-success" : "alert-danger"} mt-2`}>
          {message}
        </div>
      )}
      {loading ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped align-middle bg-white">
            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>Tên khách hàng</th>
                <th>Email</th>
                <th>Số điện thoại</th>
                <th>Địa chỉ</th>
                <th>Sản phẩm mua</th>
                <th>Số lượng</th>
                <th>Giá</th>
                <th>Giảm giá</th>
                <th>Tổng tiền</th>
                <th>Ngày mua</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {flatOrderRows.length === 0 ? (
                <tr>
                  <td colSpan={13} align="center">
                    Không có đơn hàng nào.
                  </td>
                </tr>
              ) : (
                flatOrderRows.map((row) => (
                  <tr key={row.od_id + "_" + row.id}>
                    <td>
                      <button
                        onClick={() => navigate(`/admin/order/${row.id}`)}
                        className="btn btn-sm btn-info"
                        title="Xem chi tiết"
                        style={{
                          minWidth: 36,
                          minHeight: 28,
                          display: "inline-block",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        {row.id}
                      </button>
                    </td>
                    <td>{row.name}</td>
                    <td>{row.email}</td>
                    <td>{row.phone}</td>
                    <td>{row.address}</td>
                    <td>{row.product_name}</td>
                    <td>{row.qty}</td>
                    <td>{Number(row.price).toLocaleString()}</td>
                    <td>{Number(row.discount).toLocaleString()}</td>
                    <td>{Number(row.amount).toLocaleString()}</td>
                    <td>{row.created_at}</td>
                    <td>{statusLabel(row.status)}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-warning me-1"
                        onClick={() => navigate(`/admin/order/edit/${row.id}`)}
                      >
                        Đổi trạng thái
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(row.id)}
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
