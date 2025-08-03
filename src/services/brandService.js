import httpAxios from './httpAxios';

export const IMAGE_URL = 'http://localhost/PHPAPI/assets/brand/';

const getAll = () => {
  return httpAxios.get('/api/brand/read.php');
};

const getById = (id) => {
  return httpAxios.get(`/api/brand/read_one.php?id=${id}`);
};

const create = (formData) => {
  return httpAxios.post('/api/brand/create.php', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

const update = (id, formData) => {
  return httpAxios.post(`/api/brand/update.php?id=${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

const remove = (id) => {
  const formData = new FormData();
  formData.append("id", id);
  return httpAxios.post('/api/brand/delete.php', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

const getList = (limit = 10) => {
  return httpAxios.get(`/api/brand/getList.php?limit=${limit}`);
};

const BrandService = {
  getAll,
  getById,
  create,
  update,
  remove,
  getList,
  IMAGE_URL
};

export default BrandService;
