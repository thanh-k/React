const API_URL = "http://localhost/PHPAPI/api/orderdetail/read.php";

// GỌI API bằng GET
const getByOrderId = async (order_id) => {
  const res = await fetch(`${API_URL}?order_id=${order_id}`);
  if (!res.ok) throw new Error("Lấy chi tiết đơn hàng thất bại!");

  // Kết quả thường trả về { data: [...] } hoặc { records: [...] } hoặc { orderdetails: [...] }
  const json = await res.json();
  // Ưu tiên trả về mảng đúng key
  return (
    json.data ||
    json.orderdetails ||
    json.records ||
    []
  );
};
export default {
  getByOrderId,
};
