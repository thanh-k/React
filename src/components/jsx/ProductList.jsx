import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import "../assets/css/ProductList.css";

const API_URL = "http://localhost/PHPAPI/api/product/read.php?page=1&limit=1000";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setProducts(data.data || []));
  }, []);

  return (
    <div>
      <h2 style={{margin: "30px 0 10px 30px"}}>Sản phẩm</h2>
      <div className="product-list-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
