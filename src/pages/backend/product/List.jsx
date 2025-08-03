import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductService, { IMAGE_URL } from '../../../services/productService';
import CategoryService from '../../../services/categoryService';
import BrandService from '../../../services/brandService';

function List() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [limit] = useState(10);
    const navigate = useNavigate();

    useEffect(() => {
        (async () => {
            try {
                const [catRes, brandRes] = await Promise.all([
                    CategoryService.getAll(),
                    BrandService.getAll()
                ]);
                setCategories(Array.isArray(catRes.categorys) ? catRes.categorys : []);
                setBrands(Array.isArray(brandRes.brands) ? brandRes.brands : []);
            } catch (error) {
                console.error("Lỗi khi tải danh mục / thương hiệu:", error);
            }
        })();
    }, []);

    // Khi categories và brands đã load xong thì mới load product
useEffect(() => {
  if (categories.length > 0 && brands.length > 0) {
    loadProducts(page);
  }
}, [page, categories, brands])

const loadProducts = async (pageNumber = 1) => {
    try {
        const res = await ProductService.getAll(pageNumber, limit);
        console.log("🟢 API trả về:", res); // debug

        setProducts(res.products || []);
        setTotal(res.total || 0);
    } catch (err) {
        console.error("❌ Lỗi khi tải sản phẩm:", err);
        setProducts([]);
    }
};


    const getCategoryName = (id) => {
        const found = categories.find(c => String(c.id) === String(id));
        return found ? found.name : id;
    };

    const getBrandName = (id) => {
        const found = brands.find(b => String(b.id) === String(id));
        return found ? found.name : id;
    };

    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
            try {
                const res = await ProductService.remove(id);
                if (res.success) {
                    alert("Xóa thành công!");
                    loadProducts(page);
                } else {
                    alert("Xóa thất bại: " + (res.message || "Không rõ lỗi!"));
                }
            } catch (err) {
                console.error("Lỗi khi xóa sản phẩm:", err);
                alert("Xóa thất bại.");
            }
        }
    };

    const totalPages = Math.ceil(total / limit);

    return (
        <div className="content-panel">
            <div className="page-header">
                <h2>Quản lý Sản phẩm</h2>
            </div>
            <div className="toolbar mb-3 d-flex justify-content-between">
                <Link to="/admin/product/add" className="btn btn-primary">Thêm Sản Phẩm</Link>
                <div>
                    <button
                        className="btn btn-outline-secondary me-2"
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                    >Trang trước</button>
                    <span>Trang {page}/{totalPages || 1}</span>
                    <button
                        className="btn btn-outline-secondary ms-2"
                        disabled={page >= totalPages}
                        onClick={() => setPage(page + 1)}
                    >Trang sau</button>
                </div>
            </div>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Hình ảnh</th>
                        <th>Loại</th>
                        <th>Thương hiệu</th>
                        <th>Tên</th>
                        <th>Chi tiết</th>
                        <th>Giá mua</th>
                        <th>Giá sale</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(item => (
                        <tr key={item.id}>
                            <td>
                                <Link to={`/admin/product/${item.id}`} className="btn btn-sm btn-info" title="Xem chi tiết">
                                    {item.id}
                                </Link>
                            </td>
                            <td>
  <img
    src={
      item.thumbnail
        ? `${IMAGE_URL}${item.thumbnail}`
        : "/no-image.png"
    }
    alt={item.name || "no image"}
    width={100}
    height={100}
    style={{ objectFit: "cover", border: "1px solid #ddd" }}
    onError={(e) => {
      e.target.onerror = null;
      e.target.src = "/no-image.png";
    }}
  />
</td>



                            <td>{getCategoryName(item.category_id)}</td>
                            <td>{getBrandName(item.brand_id)}</td>
                            <td>{item.name}</td>
                            <td>{item.detail}</td>
                            <td>{item.price_buy}</td>
                            <td>{item.price_sale}</td>
                            <td>
                                <Link to={`/admin/product/edit/${item.id}`} className="btn btn-warning btn-sm me-2">Sửa</Link>
                                <button onClick={() => handleDelete(item.id)} className="btn btn-danger btn-sm">Xóa</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default List;
