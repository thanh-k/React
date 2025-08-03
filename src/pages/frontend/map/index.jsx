import React from 'react';

const GOOGLE_MAPS_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.764933029694!2d106.6811858153347!3d10.830934361350796!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317528d0042494a7%3A0x89a1f7e23ad10af0!2zMTAzIFTDom5nIE5ob24gUGjDuiwgUGjGsOG7m2MgTG9uZyBCLCBUxINuIFBo4bunLCBIdeG7kWMgQ2jDrSBNaW5oLCBWaeG7h3QgTmFt!5e0!3m2!1svi!2s!4v1720600000000!5m2!1svi!2s";

const DirectionsPage = () => {
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">Chỉ Đường Đến K_Thanh</h1>
        <p className="mb-4 text-lg text-gray-700">
          Địa chỉ: <b>103 Tăng Nhơn Phú, Phước Long B, TP.Thủ Đức, TP.HCM</b>
        </p>
        <div className="w-full rounded overflow-hidden border" style={{ height: 400 }}>
          <iframe
            title="Chỉ đường tới KXTech"
            src={GOOGLE_MAPS_EMBED}
            width="100%"
            height="100%"
            style={{ border: 0, width: "100%", height: "100%" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div className="mt-4 text-center">
          <a
            href="https://goo.gl/maps/rECQ7cwi1FMLQ5J28"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline hover:text-blue-800"
          >
            Mở bản đồ lớn trên Google Maps
          </a>
        </div>
      </div>
    </div>
  );
};

export default DirectionsPage;
