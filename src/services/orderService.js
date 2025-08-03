import httpAxios from './httpAxios';

// Lấy toàn bộ đơn hàng
const getAll = () => httpAxios.get('/api/order/read.php');

// Lấy chi tiết đơn hàng theo id
const getById = (id) => httpAxios.get(`/api/order/read_one.php?id=${id}`);

// Thêm đơn hàng mới
const create = (formData) =>
  httpAxios.post('/api/order/create.php', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

// Cập nhật đơn hàng
const update = (id, formData) =>
  httpAxios.post(`/api/order/update.php?id=${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

// Xóa đơn hàng
const remove = (id) =>
  httpAxios.delete(`/api/order/delete.php?id=${id}`);

// Lấy danh sách đơn hàng theo trạng thái (nếu backend hỗ trợ)
const getList = (status, limit = 10) =>
  httpAxios.get(`/api/order/getList.php?status=${status}&limit=${limit}`);

const OrderService = {
  getAll,
  getById,
  create,
  update,
  remove,
  getList
};

export default OrderService;
