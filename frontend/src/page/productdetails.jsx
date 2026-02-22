import React, { useState } from "react";
import { useLocation } from "react-router-dom";

const ProductDetails = () => {
  const location = useLocation();
  const { data } = location.state || {};

  if (!data) {
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        No product data found
      </p>
    );
  }

  // ⭐ FIXED IMAGE URL (only ONE image)
  const imageUrl = `http://localhost:4000/productimg/${data.imgname}`;

  // ⭐ Selected image = only one
  const [selectedImage] = useState(imageUrl);

  // ADD TO CART
  const addToCart = async (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let existing = cart.find((item) => item.productid === product.productid);
    if (existing){
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    let token = localStorage.getItem("token");
    localStorage.setItem("cart", JSON.stringify(cart));
    if (!token) {
      alert("Still User Not Exist Please Login");
      return;
    }
    alert("Added to Cart");
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", color: "#333" }}>
      <style>{`
        .product-container {
          max-width: 1100px;
          margin: 50px auto;
          padding: 0 40px;
        }
        .breadcrumb {
          font-size: 14px;
          color: #777;
          margin-bottom: 20px;
        }
        .breadcrumb span {
          color: #615fff;
          font-weight: 500;
        }
        .product-main {
          display: flex;
          flex-direction: row;
          gap: 80px;
        }
        .image-section {
          display: flex;
          gap: 20px;
        }

        /* ⭐ IMAGE ANIMATION */
        .main-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          animation: fadeIn 0.8s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        .main-image-box {
          width: 400px;
          height: 400px;
          border: 1px solid #ddd;
          border-radius: 8px;
          overflow: hidden;
          background: #f9f9f9;
        }

        .info-section {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .product-title {
          font-size: 28px;
          font-weight: 600;
          margin-bottom: 10px;
        }
        .rating {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 18px;
          color: #615fff;
          margin-bottom: 25px;
        }
        .rating p {
          color: #555;
          font-size: 15px;
        }
        .price-section .old-price {
          text-decoration: line-through;
          color: #888;
        }
        .price-section .new-price {
          font-size: 26px;
          color: #3a3afc;
          font-weight: 600;
        }
        .price-section .tax-info {
          color: #777;
          font-size: 13px;
        }
        .about-section {
          margin-top: 25px;
        }
        .about-section h3 {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 10px;
        }
        .about-section ul {
          list-style: disc;
          margin-left: 20px;
          color: #555;
          line-height: 1.6;
        }
        .button-section {
          margin-top: 40px;
          display: flex;
          gap: 20px;
        }
        .btn {
          flex: 1;
          padding: 14px;
          font-size: 16px;
          border: none;
          cursor: pointer;
          border-radius: 6px;
          transition: 0.2s;
        }
        .btn.add {
          background: #6552c6ff;
          color: #333;
        }
        .btn.add:hover {
          background: #e0e0e0;
        }
        .btn.buy {
          background: #615fff;
          color: white;
        }
        .btn.buy:hover {
          background: #4d4cf5;
        }
      `}</style>

      <div className="product-container">
        <p className="breadcrumb">
          Home / Products / Sports / <span>{data.name}</span>
        </p>

        <div className="product-main">
          {/* LEFT SIDE IMAGE */}
          <div className="image-section">
            <div className="main-image-box">
              <img
                src={selectedImage}
                alt="selected-product"
                className="main-image"
              />
            </div>
          </div>

          {/* RIGHT SIDE INFO */}
          <div className="info-section">
            <h1 className="product-title">{data.name}</h1>

            <div className="rating">
              <span>⭐⭐⭐⭐☆</span> <p>(4)</p>
            </div>

            <div className="price-section">
              <p className="old-price">MRP: $189</p>
              <p className="new-price">MRP: ${data.price}</p>
              <p className="tax-info">(inclusive of all taxes)</p>
            </div>

            <div className="about-section">
              <h3>About Product</h3>
              <ul>
                <li>{data.description}</li>
              </ul>
            </div>

            <div className="button-section">
              <button className="btn add" onClick={() => addToCart(data)}>
                Add to Cart
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
