import React from 'react';
import logo from '../../../assets/logo.png';

const IntroducePage = () => {
  return (
    <div
      className="container mx-auto px-4 py-10"
      style={{ minHeight: 480, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <div
        className="bg-white rounded-lg shadow-lg flex flex-col md:flex-row items-center p-8 gap-8 w-full max-w-5xl"
      >
        {/* Bên trái: Logo/Hình ảnh */}
        <div className="md:w-1/2 w-full flex justify-center items-center">
          <img
            src={logo} // Đổi thành logo hoặc ảnh khác của bạn
            alt="Giới thiệu"
            className="w-56 h-56 object-contain rounded-lg shadow-md bg-gray-50"
          />
        </div>

        {/* Bên phải: Nội dung giới thiệu */}
        <div className="md:w-1/2 w-full">
          <h1 className="text-3xl font-bold mb-4 text-blue-600">K_Thanh - Thế Giới Công Nghệ</h1>
          <p className="mb-3 text-gray-700 leading-relaxed text-lg">
            Chào mừng bạn đến với <b>K_Thanh</b> – Trang web bán đồ công nghệ chính hãng, cam kết chất lượng và dịch vụ tốt nhất!
          </p>
          <ul className="mb-4 list-disc pl-6 text-gray-800">
            <li>Đa dạng các sản phẩm công nghệ: điện thoại, laptop, phụ kiện, gaming gear...</li>
            <li>Đảm bảo sản phẩm chính hãng, giá cạnh tranh, bảo hành rõ ràng.</li>
            <li>Hỗ trợ khách hàng tận tâm, giao hàng nhanh toàn quốc.</li>
            <li><span className="font-semibold text-blue-500">Cam kết bảo mật thông tin khách hàng tuyệt đối.</span></li>
            <li>Chính sách đổi trả & hoàn tiền minh bạch.</li>
          </ul>
          <p className="text-gray-600 italic">
            Hãy đồng hành cùng K_Thanh để trải nghiệm mua sắm công nghệ hiện đại và an tâm nhất!
          </p>
        </div>
      </div>
    </div>
  );
};

export default IntroducePage;
