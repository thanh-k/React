import httpAxios from './httpAxios';

// Lấy tất cả chủ đề
const getAll = () => {
  return httpAxios.get('/api/topic/read.php');
};

// Lấy thông tin một chủ đề theo ID
const getById = (id) => {
  return httpAxios.get(`/api/topic/read_one.php?id=${id}`);
};

// Tạo một chủ đề mới
const create = (formData) => {
  return httpAxios.post('/api/topic/create.php', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

// Cập nhật một chủ đề
const update = (id, formData) => {
  return httpAxios.post(`/api/topic/update.php?id=${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

// Xóa một chủ đề
const remove = (id) => {
  return httpAxios.post('/api/topic/delete.php?id=' + id);
};

// Lấy danh sách chủ đề theo vị trí và status = 1
const getListByPosition = (position = 'slideshow', limit = 10) => {
  return httpAxios.get(`/api/topic/getList.php?position=${position}&limit=${limit}`);
};

const TopicService = {
  getAll,
  getById,
  create,
  update,
  remove,
  getListByPosition
};

export default TopicService;
