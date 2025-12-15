import React from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
  return (
    <>
      <h1>Daftar Produk Toko John Bush</h1>
      <div className="product-container">
        <ProductCard name="Laptop HP Victus Gaming 15" price={15000000} isAvailable={true} />
        <ProductCard name="Headset Logitech" price={500000} isAvailable={false} />
        <ProductCard name="Mouse Razer" price={300000} isAvailable={true} />
        <ProductCard name="Keyboard AJAZZ AK820" price={310000} isAvailable={true} />
        <ProductCard name="Monitior Xiaomi A241i" price={1000000} isAvailable={true} />
      </div>
    </>
  );
}

export default App;
