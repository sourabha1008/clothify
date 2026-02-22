import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Pants = () => {
  const [pants, setpants] = useState([]);
  const [baggy, setbaggy] = useState([]);
  const [adspants, setadspants] = useState([]);
  let navigate = useNavigate();

  useEffect(() => {
    const fetchProducts2 = async () => {
      try {
        const res = await fetch("http://localhost:4000/pants");
        const data = await res.json();
        setpants(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    const fetchAds2 = async () => {
      try {
        const res = await fetch("http://localhost:4000/Treadpants");
        const data = await res.json();
        setadspants(data);
      } catch (error) {
        console.error("Error fetching ads:", error);
      }
    };

    const baggy2 = async () => {
      try {
        const res = await fetch("http://localhost:4000/baggypants");
        const data = await res.json();
        setbaggy(data);
      } catch (error) {
        console.error("Error fetching baggy:", error);
      }
    };

    fetchProducts2();
    fetchAds2();
    baggy2();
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
          TRENDING PANT'S
        </h2>

        {/* ⭐ Auto-Scrolling Thumbnail Slider */}
        <div
          className="scroll-slider"
          style={{
            width: "100%",
            height: "240px",
            overflowX: "auto",
            whiteSpace: "nowrap",
            padding: "10px",
            marginTop: "10px",
            position: "relative",
          }}
        >
          <div className="scroll-inner">
            {adspants.map((display, index) => (
              <img
                key={index}
                src={`http://localhost:4000/productimg/${display.imgname}`}
                alt="ads"
                onClick={() =>
                  navigate("/productdetails", { state: { data: display } })
                }
                className="thumb-img"
                style={{
                  width: "200px",
                  height: "200px",
                  objectFit: "contain",   // FIXED ✔
                  background: "white",
                  borderRadius: "10px",
                  padding: "10px",
                  marginRight: "15px",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ⭐ BAGGY SECTION */}
      <div style={{ background: "#cbc6bfff", padding: "80px 10px" }}>
        <h2
          style={{
            textAlign: "center",
            fontWeight: "bold",
            marginBottom: "",
            color: "#222",
            textTransform: "uppercase",
            letterSpacing: "2px",
          }}
        >
          TREDING BAGGY'S
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateRows: "repeat(2, 420px)",
            gridAutoFlow: "column",
            gap: "25px",
            overflowX: "auto",
            padding: "60px",
            scrollbarWidth: "thin",
          }}
          className="scroll-hide"
        >
          {baggy.map((b, index) => (
            <div
              key={index}
              className="card shadow product-card"
              style={{
                width: "17rem",
                borderRadius: "18px",
                overflow: "hidden",
                background: "white",
                cursor: "pointer",
              }}
              onClick={() =>
                navigate("/productdetails", { state: { data: b } })
              }
            >
              <img
                src={`http://localhost:4000/productimg/${b.imgname}`}
                className="card-img-top"
                alt={b.name}
                style={{
                  height: "230px",
                  width: "100%",
                  objectFit: "contain",   // FIXED ✔
                  background: "white",
                  padding: "12px",
                }}
              />

              <div className="card-body text-center">
                <h5
                  className="card-title"
                  style={{ fontWeight: "bold", color: "#222" }}
                >
                  {b.name}
                </h5>

                <p
                  className="fw-bold"
                  style={{
                    color: "#ff6500",
                    fontSize: "20px",
                    marginTop: "10px",
                    marginBottom: "15px",
                  }}
                >
                  ₹{b.price}
                </p>

                <button
                  className="btn w-100"
                  style={{
                    background: "#000",
                    color: "white",
                    borderRadius: "25px",
                    padding: "10px",
                    fontWeight: "bold",
                    transition: "0.3s",
                  }}
                >
                  View More
                </button>
              </div>
            </div>
          ))}
        </div>

        <style>{`
          .scroll-hide::-webkit-scrollbar { height: 10px; }
          .scroll-hide::-webkit-scrollbar-thumb { background: #848484; border-radius: 10px; }
          .scroll-hide::-webkit-scrollbar-track { background: #d5d5d5; }
        `}</style>
      </div>

      {/* ⭐ AVAILABLE PANTS */}
      <h3 style={{ color: "black", padding: "20px", fontFamily: "revert" }}>
        ALL AVAILABLE PANT'S
      </h3>

      <div
        className="d-flex flex-wrap justify-content-center gap-1 p-4"
        style={{ width: "100%" }}
      >
        {pants.map((p, index) => (
          <div
            key={index}
            className="card shadow-sm product-card"
            style={{
              width: "18rem",
              borderRadius: "14px",
              overflow: "hidden",
            }}
          >
            <img
              src={`http://localhost:4000/productimg/${p.imgname}`}
              className="card-img-top card-img-zoom"
              alt={p.name}
              style={{
                height: "240px",
                objectFit: "contain",  // FIXED ✔
                background: "white",
                padding: "10px",
              }}
            />

            <div className="card-body">
              <h5 className="card-title text-center">{p.name}</h5>

              <p className="fw-bold text-primary text-center">₹{p.price}</p>

              <button
                className="btn btn-dark w-100"
                onClick={() =>
                  navigate("/productdetails", { state: { data: p } })
                }
              >
                View More
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CSS */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .scroll-inner {
            display: inline-block;
            animation: autoScroll 25s linear infinite;
          }

          @keyframes autoScroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          .thumb-img:hover {
            transform: scale(1.07);
            box-shadow: 0 6px 14px rgba(0,0,0,0.4);
          }
        `}
      </style>
    </div>
  );
};

export default Pants;
