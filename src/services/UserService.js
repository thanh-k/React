import httpAxios from './httpAxios';

// Lấy tất cả user
const getAll = () => {
  return httpAxios.get('/api/user/read.php');
};

// Lấy thông tin một user theo ID
const getById = (id) => {
  return httpAxios.get(`/api/user/read_one.php?id=${id}`);
};

// Tạo một user mới
const create = (formData) => {
  return httpAxios.post('/api/user/create.php', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

// Cập nhật một user
const update = (id, formData) => {
  return httpAxios.post(`/api/user/update.php?id=${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

// Xóa một user
const remove = (id) => {
  // Theo API thì phương thức là DELETE, nhưng nếu backend dùng POST, thì sửa thành post nhé!
  // return httpAxios.delete(`/api/user/delete.php?id=${id}`);
  return httpAxios.post(`/api/user/delete.php?id=${id}`);
};

// Lấy danh sách user theo vị trí và status = 1
const getListByPosition = (position = 'slideshow', limit = 10) => {
  return httpAxios.get(`/api/user/getList.php?position=${position}&limit=${limit}`);
};

const UserService = {
  getAll,
  getById,
  create,
  update,
  remove,
  getListByPosition
};

export default UserService;
