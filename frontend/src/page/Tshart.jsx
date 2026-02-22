import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Tshart = () => {
  const [products, setProducts] = useState([]);
  const [adsproducts, setAdProducts] = useState([]);
  let navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:4000/Tshart");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    const fetchAds = async () => {
      try {
        const res = await fetch("http://localhost:4000/treadTshart");
        const data = await res.json();
        setAdProducts(data);
      } catch (error) {
        console.error("Error fetching ads:", error);
      }
    };

    fetchProducts();
    fetchAds();
  }, []);

  return (
    <div style={{ width: "100%", background: "#dcef9e33" }}>

      {/* ⭐ TOP NEW ARRIVAL SECTION */}
      <div
        style={{
          width: "100%",
          padding: "50px",
          background: "#686767",
          color: "white",
        }}
      >
        <h2
          style={{
            marginLeft: "20px",
            fontWeight: "700",
            animation: "fadeIn 1s ease-in-out",
          }}
        >
          Upgrade Your Style With Polos
        </h2>

        {/* ⭐ Auto-Scrolling Thumbnail Slider */}
        <div
          className="scroll-slider"
          style={{
            width: "100%",
            height: "260px",
            overflowX: "auto",
            whiteSpace: "nowrap",
            padding: "10px",
            marginTop: "10px",
            position: "relative",
          }}
        >
          <div className="scroll-inner">

            {adsproducts.map((product, index) => (
              <img
                key={index}
                src={`http://localhost:4000/productimg/${product.imgname}`}
                alt="ads"
                onClick={() =>
                  navigate("/productdetails", { state: { data: product } })
                }
                className="thumb-img"
              />
            ))}

          </div>
        </div>
      </div>

      <h3 style={{ color: 'black', padding: '20px', fontFamily: 'revert' }}>
        AVAILABLE T-SHART'S
      </h3>

      {/* ⭐ PRODUCT LIST SECTION */}
      <div
        className="d-flex flex-wrap justify-content-center gap-1 p-4"
        style={{ width: "100%" }}
      >
        {products.map((product, index) => (
          <div
            key={index}
            className="card shadow-sm product-card"
            style={{
              width: "18rem",
              borderRadius: "14px",
              overflow: "hidden",
              animation: "fadeUp 0.8s ease-in-out forwards",
            }}
          >
            <img
              src={`http://localhost:4000/productimg/${product.imgname}`}
              className="card-img-top card-img-zoom"
              alt={product.name}
            />

            <div className="card-body">
              <h5 className="card-title text-center">{product.name}</h5>

              <p className="fw-bold text-primary text-center">
                ₹{product.price}
              </p>

              <button
                className="btn btn-dark w-100"
                onClick={() =>
                  navigate("/productdetails", { state: { data: product } })
                }
              >
                View More
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ⭐ CSS */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }

          /* ⭐ Fix: No Zoom – Show Full Image Properly */
          .thumb-img {
            width: 230px !important;
            height: 230px !important;
            object-fit: contain !important;
            object-position: center !important;
            background: #fff;
            border-radius: 12px;
            margin-right: 15px;
            cursor: pointer;
            transition: transform .3s ease, box-shadow .3s ease;
            padding: 5px;
          }

          .thumb-img:hover {
            transform: scale(1.07);
            box-shadow: 0 6px 14px rgba(0,0,0,0.4);
          }

          /* ⭐ Product Images Natural Fit */
          .card-img-top {
            height: 260px !important;
            width: 100% !important;
            object-fit: contain !important;
            background: #fff;
            padding: 8px;
          }

          .card-img-zoom {
            transition: transform .3s ease;
          }
          .card-img-zoom:hover {
            transform: scale(1.05);
          }

          .scroll-inner {
            display: inline-block;
            animation: autoScroll 25s linear infinite;
          }

          @keyframes autoScroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          .scroll-slider::-webkit-scrollbar {
            height: 10px;
          }

          .scroll-slider::-webkit-scrollbar-track {
            background: #444;
            border-radius: 10px;
          }

          .scroll-slider::-webkit-scrollbar-thumb {
            background: #999;
            border-radius: 10px;
          }

          .scroll-slider::-webkit-scrollbar-thumb:hover {
            background: #bbb;
          }
        `}
      </style>
    </div>
  );
};

export default Tshart;
