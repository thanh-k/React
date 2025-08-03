import httpAxios from './httpAxios';

export const IMAGE_URL = "http://localhost/PHPAPI/assets/product/";

// Lấy danh sách sản phẩm
const getAll = async (page = 1, limit = 10) => {
  try {
    const res = await httpAxios.get(`/api/product/read.php?page=${page}&limit=${limit}`);

    // ✅ KHÔNG cần res.data vì interceptor đã trả về res.data rồi
    if (res && Array.isArray(res.products)) {
      return {
        products: res.products,
        total: res.total || 0
      };
    } else {
      console.warn("⚠️ API không trả về định dạng chuẩn:", res);
      return { products: [], total: 0 };
    }

  } catch (error) {
    console.error("❌ Lỗi khi gọi API getAll:", error);
    return { products: [], total: 0 };
  }
};


const getById = (id) => httpAxios.get(`/api/product/read_one.php?id=${id}`);

const create = (formData) =>
  httpAxios.post('/api/product/create.php', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

const update = (id, formData) =>
  httpAxios.post(`/api/product/update.php?id=${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

const remove = (id) =>
  httpAxios.delete(`/api/product/delete.php?id=${id}`);

const getNew = async (limit) => {
  try {
    const res = await httpAxios.get(`/api/product/getNew.php?limit=${limit}`);
    if (res && res.success && Array.isArray(res.products)) {
      return res.products;
    } else {
      console.warn("⚠️ Không lấy được sản phẩm mới:", res);
      return [];
    }
  } catch (err) {
    console.error("❌ Lỗi lấy sản phẩm mới:", err);
    return [];
  }
};


const getSale = async (limit) => {
  const res = await httpAxios.get(`api/product/getSale.php?limit=${limit}`);
  return res.products;
};

const getCategory = async (limit, categoryid) => {
  const res = await httpAxios.get(`api/product/getCategory.php?limit=${limit}&category_id=${categoryid}`);
  return res.products;
};


const ProductService = {
  getAll,
  getById,
  create,
  update,
  remove,
  getNew,
  getSale,
  getCategory
};

export default ProductService;
