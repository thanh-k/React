import httpAxios from './httpAxios';

const CONTACT_API_URL = 'http://localhost/PHPAPI/assets/contact/'; // Nếu có ảnh, nếu không có thì có thể bỏ

const getAll = () => httpAxios.get('/api/contact/read.php');

const getById = (id) => httpAxios.get(`/api/contact/read_one.php?id=${id}`);

const create = (formData) =>
  httpAxios.post('/api/contact/create.php', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

const update = (id, formData) =>
  httpAxios.post(`/api/contact/update.php?id=${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

const remove = (id) => {
  const formData = new FormData();
  formData.append("id", id);
  return httpAxios.post(`/api/contact/delete.php`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

const getList = (position, limit = 10) =>
  httpAxios.get(`/api/contact/getList.php?position=${position}&limit=${limit}`);

// Thêm hàm trả lời liên hệ (reply)
const reply = (id, data) => {
  const formData = new FormData();
  formData.append("id", id);
  formData.append("reply", data.reply);
  formData.append("adminEmail", data.adminEmail);
  return httpAxios.post('/api/contact/reply.php', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};


const ContactService = {
  getAll,
  getById,
  create,
  update,
  remove,
  getList,
  reply,
  CONTACT_API_URL
};

export default ContactService;
