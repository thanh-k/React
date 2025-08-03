import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import OrderService from "../../../services/orderService";
import OrderDetailService from "../../../services/orderDetailService";

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [orderDetails, setOrderDetails] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    (async () => {
      // 1. Lấy đơn hàng
      const res = await OrderService.getById(id);
      setOrder(res.order || res.data);

      // 2. Lấy chi tiết đơn hàng
      const details = await OrderDetailService.getByOrderId(id);
      setOrderDetails(details);

      // 3. Tính tổng tiền từ amount của từng orderdetail
      let total = 0;
      details.forEach(item => {
        total += parseFloat(item.amount || 0);
      });
      setTotalAmount(total);
    })();
  }, [id]);

  // Trạng thái
  const renderStatus = (status) => {
    if (String(status) === "0") return <span style={{ color: "orange" }}>Chưa xác nhận</span>;
    if (String(status) === "1") return <span style={{ color: "green" }}>Đã xác nhận</span>;
    return <span style={{ color: "gray" }}>Không rõ</span>;
  };

  if (!order) return <div>Đang tải dữ liệu...</div>;

  return (
    <div className="content-panel">
      <div className="page-header">
        <h2>Chi tiết Đơn hàng #{order.id}</h2>
      </div>
      <table className="admin-table detail-table">
        <tbody>
          <tr>
            <th>Người nhận</th>
            <td>{order.name}</td>
          </tr>
          <tr>
            <th>Địa chỉ</th>
            <td>{order.address}</td>
          </tr>
          <tr>
            <th>Số điện thoại</th>
            <td>{order.phone}</td>
          </tr>
          <tr>
            <th>Tổng tiền</th>
            <td>{totalAmount.toLocaleString()}đ</td>
          </tr>
          <tr>
            <th>Trạng thái</th>
            <td>{renderStatus(order.status)}</td>
          </tr>
          <tr>
            <th>Ngày tạo</th>
            <td>{order.created_at ? new Date(order.created_at).toLocaleString() : "---"}</td>
          </tr>
          <tr>
            <th>Cập nhật lần cuối</th>
            <td>{order.updated_at ? new Date(order.updated_at).toLocaleString() : "---"}</td>
          </tr>
        </tbody>
      </table>
      {/* ... */}
      <div className="mt-3">
        <Link to="/admin/order" className="btn btn-secondary">
          Danh sách Đơn hàng
        </Link>
      </div>
    </div>
  );
};

export default OrderDetail;
