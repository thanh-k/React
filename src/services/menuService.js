import httpAxios from './httpAxios';

// Đọc toàn bộ menu
const getAll = () => httpAxios.get('/api/menu/read.php');

// Đọc 1 menu theo id
const getById = (id) => httpAxios.get(`/api/menu/read_one.php?id=${id}`);

// Thêm menu mới (FormData hoặc object đều ok)
const create = (formData) =>
  httpAxios.post('/api/menu/create.php', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

// Sửa menu (FormData hoặc object)
const update = (id, formData) =>
  httpAxios.post(`/api/menu/update.php?id=${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

// Xóa menu (API dùng DELETE, truyền id trên URL)
const remove = (id) =>
  httpAxios.delete(`/api/menu/delete.php?id=${id}`);

// Lấy danh sách theo vị trí và status, ví dụ: position=slideshow
const getList = (position, limit = 10) =>
  httpAxios.get(`/api/menu/getList.php?position=${position}&limit=${limit}`);

const MenuService = {
  getAll,
  getById,
  create,
  update,
  remove,
  getList
};

export default MenuService;
