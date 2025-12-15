import React from "react";
import "../App.css"; 

const ProductCard = ({ name, price, isAvailable }) => {
  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);

  return (
    <>
      <div className="product-card">
        <h3>{name}</h3>
        {isAvailable ? (
          <p className="price">{formattedPrice}</p>
        ) : (
          <p className="out-of-stock">Stok Habis</p>
        )}
      </div>
    </>
  );
};

export default ProductCard;
