import React, { useEffect, useState } from 'react';
import { FaArrowCircleRight, FaChevronRight } from 'react-icons/fa';
import '../css/CategorySidebar.css';

const API_CATEGORY = "http://localhost/PHPAPI/api/category/read.php";

const CategorySidebar = () => {
  const [categories, setCategories] = useState([]);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [activeId, setActiveId] = useState(null); // Thêm state lưu id category đang chọn

  useEffect(() => {
    fetch(API_CATEGORY)
      .then(res => res.json())
      .then(data => {
        let arr = data.categories || data.categorys || [];
        // Loại bỏ trùng lặp theo id
        const uniqueArr = arr.filter((cat, idx, self) =>
          idx === self.findIndex((c) => c.id === cat.id)
        );
        setCategories(uniqueArr); // Phải dùng uniqueArr thay vì arr nhé!
      })
      .catch(() => setCategories([]));
  }, []);

  const handleSubMenuToggle = (id) => {
    setOpenSubMenu(openSubMenu === id ? null : id);
  };

  // Khi click vào category, setActiveId để active đổi màu
  const handleCategoryClick = (id) => {
    setActiveId(id);
  };

  // Hiển thị tối đa 4 category, nếu chưa bấm "Xem thêm"
  const showCategories = showAll ? categories : categories.slice(0, 4);

  return (
    <aside className="category-sidebar">
      <div className="sidebar-title">
        <h2>DANH MỤC</h2>
      </div>
      <div className="sidebar-content">
        <ul className="category-list">
          {showCategories.map((category) => (
            <li
              key={category.id}
              className={`category-item${activeId === category.id ? " active" : ""}`} // Thêm class active
              onClick={() => handleCategoryClick(category.id)}
            >
              <div
                className="item-main"
                onClick={(e) => {
                  e.stopPropagation();
                  if (category.children) handleSubMenuToggle(category.id);
                }}
              >
                <a href={`/danh-muc/${category.slug || category.id}`}>
                  <FaArrowCircleRight className="item-icon" />
                  <span>{category.name || category.ten || category.title}</span>
                </a>
                {category.children && <FaChevronRight className="submenu-toggle-icon" />}
              </div>
              {category.children && openSubMenu === category.id && (
                <ul className="submenu-list">
                  {category.children.map((child) => (
                    <li key={child.id} className="submenu-item">
                      <a href={`/danh-muc/${child.slug || child.id}`}>{child.name || child.ten || child.title}</a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}

          {/* Nút xem thêm hoặc thu gọn */}
          {!showAll && categories.length > 4 && (
            <li className="category-item view-more">
              <div className="item-main" onClick={() => setShowAll(true)} style={{ cursor: "pointer" }}>
                <FaArrowCircleRight className="item-icon" />
                <span>Xem thêm</span>
              </div>
            </li>
          )}
          {showAll && categories.length > 4 && (
            <li className="category-item view-more">
              <div className="item-main" onClick={() => setShowAll(false)} style={{ cursor: "pointer" }}>
                <FaArrowCircleRight className="item-icon" />
                <span>Thu gọn</span>
              </div>
            </li>
          )}
        </ul>
      </div>
    </aside>
  );
};

export default CategorySidebar;
