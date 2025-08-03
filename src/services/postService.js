import httpAxios from './httpAxios';

const getAll = () => {
  return httpAxios.get('/api/post/read.php');
};

const getById = (id) => {
  return httpAxios.get(`/api/post/read_one.php?id=${id}`);
};

const create = (formData) => {
  return httpAxios.post('/api/post/create.php', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

const update = (id, formData) => {
  return httpAxios.post(`/api/post/update.php?id=${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

const remove = (id) => {
  // CHỈ truyền id trên URL, không truyền body.
  return httpAxios.post(`/api/post/delete.php?id=${id}`);
};

const PostService = {
  getAll,
  getById,
  create,
  update,
  remove
};

export default PostService;
