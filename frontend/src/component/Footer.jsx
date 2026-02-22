import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        background: "#373737ff",
        color: "white",
        height:'270px',
        padding: "40px 30px",
        marginTop: "30px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "30px",
        }}
      >
        {/* LOGO */}
        <div style={{ flex: "1 1 250px" }}>
          <h2 style={{ marginBottom: "10px",marginRight:'200px' }}>OmniCore Digital</h2>
          <p style={{ color: "#ccc",marginRight:'200px'}}>
            Your trusted online shopping partner.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div style={{ flex: "1 1 200px" }}>
          <h3 style={{ marginBottom: "10px" }}>Quick Links</h3>
          <ul style={{ listStyle: "none", padding: 0, color: "#ccc" }}>
            <li><a href="/" style={{ color: "#ccc", textDecoration: "none" }}>Home</a></li>
            <li><a href="/Tshart" style={{ color: "#ccc", textDecoration: "none" }}>Go To Tshart page</a></li>
               <li><a href="/Pants" style={{ color: "#ccc", textDecoration: "none" }}>Go To Pants page</a></li>
            <li><a href="/cart" style={{ color: "#ccc", textDecoration: "none" }}>Cart</a></li>
            
          </ul>
        </div>

        {/* CONTACT */}
        <div style={{ flex: "1 1 200px" }}>
          <h3 style={{ marginBottom: "10px" }}>Contact Us</h3>
          <p style={{ color: "#ccc" }}>Email: Clothify@Clothify.com</p>
          <p style={{ color: "#ccc" }}>Phone: +91 6362002508</p>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div
        style={{
          marginTop: "10px",
          borderTop: "1px solid #333",
          paddingTop: "5px",
          color: "#aaa",
        }}
      >
        © {new Date().getFullYear()} ShopDude. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
