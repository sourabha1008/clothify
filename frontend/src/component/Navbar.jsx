import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const token = localStorage.getItem("token");
  const [search, setSearch] = useState("");

  return (
    <>
      <nav
        className="navbar navbar-expand-lg bg-white shadow-sm px-4"
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 999,
          height: "70px",
        }}
      >
        <div className="container-fluid">

          {/* LOGO */}
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <div
              style={{
                padding: "8px 18px",
                borderRadius: "30px",
                background: "#000",
                color: "white",
                fontWeight: "600",
                fontSize: "20px",
                letterSpacing: "1px",
                boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
              }}
            >
              Clothify
            </div>
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* NAV SECTION */}
          <div
            className="collapse navbar-collapse justify-content-between"
            id="navbarNav"
          >
            {/* LEFT LINKS */}
            <ul className="navbar-nav align-items-center gap-3">
              <li className="nav-item">
                <Link className="nav-link nav-modern" to="/Tshart">T-Shirts</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link nav-modern" to="/Pants">Pants</Link>
              </li>
            </ul>

            {/* ⭐ CENTER SEARCH BAR ⭐ */}
        

      








            {/* RIGHT ICONS */}
            <ul className="navbar-nav align-items-center gap-3">

              <li className="nav-item">
                <Link className="nav-link nav-modern" to="/AddToCart">
                  Add To Cart
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link fs-3" to="/Cart">
                  🛍️
                </Link>
              </li>

              <li className="nav-item text-center">
                <Link className="nav-link nav-modern" to="/REG">
                  <svg 
                    width="26" height="26" 
                    viewBox="0 0 24 24" 
                    fill="none"
                    stroke="currentColor" 
                    strokeWidth="1.7" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="4"/>
                    <path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>
                  </svg>
                </Link>

                {!token && (
                  <small style={{ fontSize: "12px", color: "gray" }}>
                    Login here
                  </small>
                )}
              </li>

            </ul>
          </div>
        </div>
      </nav>

      {/* Space below fixed navbar */}
      <div style={{ height: "80px" }}></div>

      {/* STYLING */}
      <style>
        {`
          .nav-modern {
            font-size: 16px;
            font-weight: 500;
            padding: 6px 12px;
            border-radius: 10px;
            transition: all 0.3s ease;
          }

          .nav-modern:hover {
            background: #000;
            color: white !important;
          }

          /* ⭐ CENTER SEARCH BOX DESIGN ⭐ */
          .search-box-container {
            flex: 1;
            display: flex;
            justify-content: center;
          }

          .search-box {
            width: 60%;
            max-width: 450px;
            padding: 8px 15px;
            border-radius: 25px;
            border: 1px solid #ccc;
            outline: none;
            font-size: 15px;
            transition: 0.3s ease;
          }

          .search-box:focus {
            border-color: black;
            box-shadow: 0 0 8px rgba(0,0,0,0.2);
          }
        `}
      </style>
    </>
  );
}

export default Navbar;
