import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const API_URL = "http://localhost/PHPAPI/api";

export default function OrderEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [orderDetails, setOrderDetails] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetchAll() {
      setLoading(true);

      // Lấy thông tin đơn
      const res = await axios.get(`${API_URL}/order/read_one.php?id=${id}`);
      const orderData = res.data.data || res.data.order;
      setOrder(orderData);

      // Lấy chi tiết đơn hàng
      const odRes = await axios.get(`${API_URL}/orderdetail/read.php`);
      const allOrderDetails = odRes.data.data || odRes.data.orderdetails || [];
      setOrderDetails(allOrderDetails.filter(od => od.order_id == id));

      // Lấy danh sách sản phẩm
      const productRes = await axios.get(`${API_URL}/product/read.php?page=1&limit=999`);
      setProducts(productRes.data.products || []);

      setLoading(false);
    }
    fetchAll();
  }, [id]);

  // Xử lý thay đổi form
  const handleChange = (e) => {
    setOrder({ ...order, [e.target.name]: e.target.value });
  };

  const handleDetailChange = (odId, field, value) => {
    setOrderDetails(orderDetails.map(od =>
      od.id === odId ? { ...od, [field]: value } : od
    ));
  };

  // Đổi trạng thái
  const handleStatusToggle = () => {
    setOrder({ ...order, status: order.status == 1 || order.status == "1" ? 0 : 1 });
  };

  // Lưu lại
  const handleSave = async () => {
    setSaving(true);

    // Update đơn hàng (chỉ cập nhật các trường cần thiết)
    await axios.post(`${API_URL}/order/update.php?id=${id}`, {
      ...order
    });

    // Update từng chi tiết đơn (số lượng)
    for (const od of orderDetails) {
      await axios.post(`${API_URL}/orderdetail/update.php?id=${od.id}`, {
        qty: od.qty
        // Có thể thêm các trường khác nếu cần (price, discount...)
      });
    }
    setSaving(false);
    alert("Cập nhật thành công!");
    avigate('/admin/order'); // Quay về list hoặc bạn tùy chọn
  };

  if (loading || !order) return <div>Đang tải dữ liệu...</div>;

  return (
    <div className="container py-4">
      <h2>Chỉnh sửa đơn hàng #{order.id}</h2>
      <div className="row mb-3">
        <div className="col-md-4 mb-2">
          <label className="form-label fw-bold">Tên khách hàng</label>
          <input className="form-control" value={order.name} disabled />
        </div>
        <div className="col-md-4 mb-2">
          <label className="form-label fw-bold">Email</label>
          <input className="form-control" value={order.email} disabled />
        </div>
        <div className="col-md-4 mb-2">
          <label className="form-label fw-bold">Số điện thoại</label>
          <input
            className="form-control"
            name="phone"
            value={order.phone}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-8 mb-2">
          <label className="form-label fw-bold">Địa chỉ</label>
          <input
            className="form-control"
            name="address"
            value={order.address}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-4 mb-2">
          <label className="form-label fw-bold">Trạng thái</label>
          <div>
            <button
              className={`btn ${order.status == 1 ? "btn-success" : "btn-danger"} btn-sm fw-bold`}
              onClick={handleStatusToggle}
              type="button"
            >
              {order.status == 1 ? "Đã thanh toán" : "Chưa thanh toán"}
            </button>
          </div>
        </div>
      </div>
      <h4 className="mt-3">Danh sách sản phẩm</h4>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Tên sản phẩm</th>
            <th>Số lượng</th>
          </tr>
        </thead>
        <tbody>
          {orderDetails.map((od) => {
            const product = products.find(p => p.id == od.product_id);
            return (
              <tr key={od.id}>
                <td>{product?.name || "?"}</td>
                <td>
                  <input
                    type="number"
                    min={1}
                    className="form-control"
                    value={od.qty}
                    onChange={e =>
                      handleDetailChange(od.id, "qty", e.target.value)
                    }
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <button
        className="btn btn-primary"
        disabled={saving}
        onClick={handleSave}
      >
        {saving ? "Đang lưu..." : "Lưu thay đổi"}
      </button>
      <button
        className="btn btn-secondary ms-2"
        onClick={() => navigate(-1)}
      >
        Quay lại
      </button>
    </div>
  );
}
