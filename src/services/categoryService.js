import httpAxios from './httpAxios';

const CATEGORY_IMAGE_URL = 'http://localhost/PHPAPI/assets/category/';

const getAll = () => httpAxios.get('/api/category/read.php');
const getById = (id) => httpAxios.get(`/api/category/read_one.php?id=${id}`);
const create = (formData) =>
  httpAxios.post('/api/category/create.php', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
const update = (id, formData) =>
  httpAxios.post(`/api/category/update.php?id=${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
const remove = (id) => {
  const formData = new FormData();
  formData.append("id", id);
  return httpAxios.post(`/api/category/delete.php`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};
const getList = (position, limit = 10) =>
  httpAxios.get(`/api/category/getList.php?position=${position}&limit=${limit}`);

const CategoryService = {
  getAll,
  getById,
  create,
  update,
  remove,
  getList,
  CATEGORY_IMAGE_URL
};

export default CategoryService;
