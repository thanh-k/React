import httpAxios from './httpAxios';

export const IMAGE_URL = 'http://localhost/PHPAPI/assets/banner/';

const getAll = () => {
    return httpAxios.get('/api/banner/read.php');
};
const getById = (id) => {
    return httpAxios.get(`/api/banner/read_one.php?id=${id}`);
};
const create = (formData) => {
    return httpAxios.post('/api/banner/create.php', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
};
const update = (id, formData) => {
    return httpAxios.post(`/api/banner/update.php?id=${id}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
};
const remove = (id) => {
    return httpAxios.delete(`/api/banner/delete.php?id=${id}`);
};
const getByPosition = (position, limit = 10) => {
    return httpAxios.get(`/api/banner/getList.php?position=${position}&limit=${limit}`);
};
const BannerService = {
    getAll,
    getById,
    create,
    update,
    remove,
    getByPosition
};

export default BannerService;