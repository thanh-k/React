import React from 'react';
import BrandService from '../services/brandService';

const BrandCard = ({ brand }) => {
  if (!brand) return null;
  return (
    <div className="brand-card p-4 border rounded shadow text-center transition-transform duration-300 hover:scale-105 hover:shadow-lg">
      <img
        src={`${BrandService.IMAGE_URL}${brand.image}`}
        alt={brand.name}
        className="mx-auto mb-2 rounded-full"
        style={{ width: 80, height: 80, objectFit: 'cover' }}
      />
      <h3 className="text-lg font-semibold text-gray-800">{brand.name}</h3>
      <p className="text-gray-600 mt-1">{brand.description}</p>
    </div>
  );
};

export default BrandCard;
