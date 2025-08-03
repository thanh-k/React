import React, { useState } from 'react';

// Đổi thành đúng URL API PHP của bạn
const API_CONTACT_CREATE = 'http://localhost/PHPAPI/api/contact/create.php';

const ContactPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    title: '',
    content: '',
    status: 1,
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [formError, setFormError] = useState({});

  // Kiểm tra các trường bắt buộc
  const validate = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = 'Vui lòng nhập họ và tên!';
    if (!form.email.trim()) errors.email = 'Vui lòng nhập email!';
    if (!form.phone.trim()) errors.phone = 'Vui lòng nhập số điện thoại!';
    if (!form.title.trim()) errors.title = 'Vui lòng nhập tiêu đề!';
    if (!form.content.trim()) errors.content = 'Vui lòng nhập nội dung!';
    return errors;
  };

  // Xử lý thay đổi input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFormError({ ...formError, [e.target.name]: '' });
  };

  // Xử lý submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    const errors = validate();
    setFormError(errors);

    if (Object.keys(errors).length > 0) return; // Không gửi nếu có lỗi

    setLoading(true);
    try {
      const res = await fetch(API_CONTACT_CREATE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setMsg('✔️ Gửi liên hệ thành công!');
        setForm({ name: '', email: '', phone: '', title: '', content: '', status: 1 });
      } else {
        setMsg(data.message || 'Gửi liên hệ thất bại!');
      }
    } catch (err) {
      setMsg('Lỗi kết nối API!');
    }
    setLoading(false);
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col md:flex-row gap-10 max-w-4xl mx-auto">
        {/* Bên trái: Thông tin liên hệ */}
        <div className="md:w-1/2 w-full">
          <h2 className="text-2xl font-bold mb-4 text-blue-700">Liên hệ với chúng tôi</h2>
          <ul className="mb-6 text-gray-700">
            <li><b>Địa chỉ:</b> 103 Tăng Nhơn Phú, Phước Long B, TP.Thủ Đức, TP.HCM</li>
            <li><b>Hotline:</b> 19001508</li>
            <li><b>Email:</b> <a href="mailto:info@kxtech.vn" className="text-blue-600">info@kthanh.vn</a></li>
            <li><b>Facebook:</b> <a href="https://facebook.com/" className="text-blue-600" target="_blank" rel="noopener noreferrer">facebook.com/kthanh</a></li>
          </ul>
          <p className="text-gray-600">
            Chúng tôi sẽ phản hồi nhanh nhất có thể. Mọi ý kiến đóng góp của bạn đều là động lực để chúng tôi phục vụ tốt hơn!
          </p>
        </div>

        {/* Bên phải: Form liên hệ */}
        <div className="md:w-1/2 w-full">
          <h3 className="text-xl font-semibold mb-3">Gửi liên hệ nhanh</h3>
          {msg && <div className={`mb-2 font-semibold ${msg.includes('thành công') ? 'text-green-600' : 'text-red-600'}`}>{msg}</div>}
          <form onSubmit={handleSubmit} autoComplete="off">
            <input
              name="name"
              type="text"
              className="border p-2 mb-1 rounded w-full"
              placeholder="Họ và tên"
              value={form.name}
              onChange={handleChange}
              disabled={loading}
            />
            {formError.name && <div className="text-red-600 mb-2 text-sm">{formError.name}</div>}
            <input
              name="email"
              type="email"
              className="border p-2 mb-1 rounded w-full"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              disabled={loading}
            />
            {formError.email && <div className="text-red-600 mb-2 text-sm">{formError.email}</div>}
            <input
              name="phone"
              type="text"
              className="border p-2 mb-1 rounded w-full"
              placeholder="Số điện thoại"
              value={form.phone}
              onChange={handleChange}
              disabled={loading}
            />
            {formError.phone && <div className="text-red-600 mb-2 text-sm">{formError.phone}</div>}
            <input
              name="title"
              type="text"
              className="border p-2 mb-1 rounded w-full"
              placeholder="Tiêu đề"
              value={form.title}
              onChange={handleChange}
              disabled={loading}
            />
            {formError.title && <div className="text-red-600 mb-2 text-sm">{formError.title}</div>}
            <textarea
              name="content"
              className="border p-2 mb-1 rounded w-full"
              placeholder="Nội dung liên hệ"
              rows="4"
              value={form.content}
              onChange={handleChange}
              disabled={loading}
            ></textarea>
            {formError.content && <div className="text-red-600 mb-2 text-sm">{formError.content}</div>}
            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2 rounded font-semibold hover:bg-blue-700 transition w-full mt-2"
              disabled={loading}
            >
              {loading ? 'Đang gửi...' : 'Gửi liên hệ'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
