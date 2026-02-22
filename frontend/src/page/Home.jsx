import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [ads, setAds] = useState([]);
  const [adstsharts, setAdstsharts] = useState([]);
  const [adspants, setAdspants] = useState([]);
  const [con, setcon] = useState({name:'',email:'',info:''});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:4000/Ads");
        const data = await res.json();
        setAds(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    const fetchTshirts = async () => {
      try {
        const res = await fetch("http://localhost:4000/treadTshart");
        const data = await res.json();
        setAdstsharts(data);
      } catch (error) {
        console.error("Error fetching T-Shirts:", error);
      }
    };

    const fetchPants = async () => {
      try {
        const res = await fetch("http://localhost:4000/Treadpants");
        const data = await res.json();
        setAdspants(data);
      } catch (error) {
        console.error("Error fetching Pants:", error);
      }
    };

    fetchProducts();
    fetchTshirts();
    fetchPants();
  }, []);

  const Coninf = (e) => {
    e.preventDefault();
    let token = localStorage.getItem("token");
    fetch("http://localhost:4000/contect", {
      method: "POST",   
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(con),
    });
    console.log("mnbv", con);
  }

  let contect = (e) => {
    const { name, value } = e.target;
    setcon(pre => ({...pre, [name]: value}));
  }

  return (
    <div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&family=Roboto+Slab:wght@400;700&display=swap');

        * { font-family: 'Poppins', sans-serif; margin:0; padding:0; box-sizing:border-box; }
        body { background: #fff7ea; }

        @keyframes slideUp { 0% { opacity: 0; transform: translateY(20px); } 100% { opacity: 1; transform: translateY(0); } }
        @keyframes pop { 0% { transform: scale(0.5); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
        @keyframes fadeUp { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } }
        @keyframes scrollLeft { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

        .text-anim { animation: slideUp 1s ease forwards; }

        .btn-anim {
          animation: pop 0.6s ease;
          padding: 14px 28px;
          border-radius: 12px;
          border: none;
          font-size: 17px;
          font-weight: 700;
          background: linear-gradient(45deg, #ff9d00ff, #ff6600);
          color: white;
          cursor: pointer;
          transition: 0.3s ease;
          box-shadow: 0 5px 15px rgba(255, 140, 0, 0.3);
        }
        .btn-anim:hover { transform: scale(1.08); box-shadow: 0 8px 20px rgba(255, 140, 0, 0.5); }

        .feature-box {
          height: 70px;
          width: 180px;
          background: white;
          border-radius: 10px;
          border: 2px solid black;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(0,0,0,0.2);
          transition: 0.3s ease;
          animation: fadeUp 0.8s ease forwards;
          opacity: 0;
          font-family: 'Roboto Slab', serif;
          font-size: 14px;
        }
        .feature-box:hover { transform: scale(1.07) translateY(-3px); box-shadow: 0 8px 18px rgba(0,0,0,0.3); }

        .section-title {
          font-family: 'Roboto Slab', serif;
          font-size: 34px;
          font-weight: 700;
          text-align: center;
          margin: 30px 0 15px 0;
          color: #7a3b01;
          animation: slideUp 1s ease forwards;
        }

        .cards-wrapper {
          display: flex;
          width: max-content;
          gap: 25px;
          animation: scrollLeft linear infinite;
          animation-duration: 60s;
        }
        .cards-wrapper:hover { animation-play-state: paused; }

        .card {
          display: inline-block;
          width: 500px;
          height: 350px;
          background: white;
          border-radius: 20px;
          border: 1px solid black;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card:hover { transform: scale(1.06); box-shadow: 0 8px 20px rgba(0,0,0,0.25); }

        /* 🔥 FIXED — IMAGE NOW COVERS TOP, NOT CENTER */
        .card-image {
          height: 70%;
          width: 100%;
          background-position: top;
          background-size: cover;
          background-repeat: no-repeat;
        }

        .card-info {
          height: 30%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          background: #f5f5f5;
          text-align: center;
          font-family: 'Roboto Slab', serif;
        }
        .card-info h4 { margin: 5px 0; font-weight: 700; font-size: 16px; color: #333; }
        .card-info p { margin: 0; font-weight: 700; font-size: 14px; color: #ff6600; }

        .ads-img {
          height: 80%;
          width: auto;
          border-radius: 15px;
          transition: transform 0.3s ease;
          object-fit: contain;
        }

        .features-container {
          width: 100%;
          background: #fae4c1ff;
          padding: 25px 0;
          margin-top: 20px;
          border-top: 2px solid black;
          border-bottom: 2px solid black;
          display: flex;
          justify-content: center;
          gap: 30px;
        }

        .top-banner {
          height: 500px;
          width: 100%;
          display: flex;
          background: linear-gradient(to right, #fff7ea, #ff9d00ff);
        }

        .scroll-section {
          background: #fae4c1ff;
          overflow: hidden;
          padding: 20px 0;
        }

        .contact-section {
          width: 100%;
          background: #f8e7d9;
          padding: 50px 0 80px 0;
        }

        .contact-title {
          text-align: center;
          font-family: 'Roboto Slab', serif;
          color: #6b3000;
          font-size: 38px;
          font-weight: 700;
          margin-bottom: 40px;
          animation: slideUp 1s ease forwards;
        }

        .contact-container {
          width: 90%;
          margin: auto;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 20px;
          gap: 40px;
        }

        .contact-left {
          width: 40%;
          font-size: 18px;
          line-height: 32px;
          color: #3a1a00;
          animation: fadeUp 1s ease forwards;
        }

        .contact-left div { 
          margin-bottom: 18px; 
          display: flex; 
          align-items: center;
          gap: 10px;
        }

        .contact-right {
          width: 50%;
          animation: fadeUp 1.4s ease forwards;
        }

        .contact-input {
          width: 100%;
          padding: 16px;
          border-radius: 10px;
          border: 2px solid #b08b69;
          margin-bottom: 18px;
          font-size: 16px;
          outline: none;
          background: white;
        }

        .contact-right button {
          padding: 14px 32px;
          background: #6b3000;
          color: white;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-size: 18px;
          transition: 0.3s ease;
        }
        .contact-right button:hover {
          background: #8c3d00;
          transform: scale(1.04);
        }
      `}</style>

      {/* TOP BANNER */}
      <div className="top-banner">
        <div style={{ width: '55%', height: '100%' }} className="text-anim">
          <h1 style={{ color: '#7a3b01', paddingTop: '100px', paddingLeft: '80px', fontSize: '44px', fontWeight: '700' }}>
            Limited Drop Grab Yours
          </h1>
          <h4 style={{ paddingLeft: '60px', paddingTop: '10px', color: '#5a5a5a', lineHeight: '28px', fontFamily:'Roboto Slab, serif', fontSize:'16px' }}>
            Sweat-friendly fabric — Stay cool in any weather.<br /><br />
            High-quality stitching — Durable, lightweight & long-lasting.
          </h4>

          <div style={{ display: 'flex', marginTop: '25px' }}>
            <button className="btn-anim" style={{ marginLeft: '200px' }} onClick={() => navigate("/Tshart")}>T-Shirts</button>
            <button className="btn-anim" style={{ marginLeft: '15px' }} onClick={() => navigate("/Pants")}>Pants</button>
          </div>
        </div>

        <div style={{ width: '45%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: "hidden" }}>
          {ads.map((i, index) => (
            <img key={index} className="ads-img" src={`http://localhost:4000/productimg/${i.imgname}`} />
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div className="features-container">
        <div className="feature-box"><div style={{ fontSize: "26px" }}>🚚</div><div>FREE DELIVERY</div></div>
        <div className="feature-box"><div style={{ fontSize: "26px" }}>🔁</div><div>7-DAY EASY RETURN</div></div>
        <div className="feature-box"><div style={{ fontSize: "26px" }}>⭐</div><div>PREMIUM QUALITY</div></div>
      </div>

      {/* NEW ARRIVALS T-SHIRTS */}
      <div className="section-title">New Arrivals in T-Shirts</div>
      <div className="scroll-section">
        <div className="cards-wrapper" style={{ width:`${adstsharts.length * 400}px` }}>
          {adstsharts.concat(adstsharts).map((product, index) => (
            <div key={index} className="card" onClick={() => navigate("/Tshart")}>
              <div className="card-image" style={{ backgroundImage: `url(http://localhost:4000/productimg/${product.imgname})` }} />
              <div className="card-info">
                <h4>{product.name}</h4>
                <p>₹{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NEW ARRIVALS PANTS */}
      <div className="section-title">New Arrivals in Pants</div>
      <div className="scroll-section">
        <div className="cards-wrapper" style={{ width: `${adspants.length * 400}px` }}>
          {adspants.concat(adspants).map((product, index) => (
            <div key={index} className="card" onClick={() => navigate("/Pants")}>
              <div className="card-image" style={{ backgroundImage: `url(http://localhost:4000/productimg/${product.imgname})` }} />
              <div className="card-info">
                <h4>{product.name}</h4>
                <p>₹{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CONTACT SECTION */}
      <div className="contact-section">
        <div className="contact-title">CONTACT US  FOR MORE REQUIREMENT</div>
        <div className="contact-container">
          <div className="contact-left">
            <div>📍 123 Campsite Avenue, Wilderness, CA 98765</div>
            <div>📧 info@clothify.com</div>
            <div>📞 +91 98765 43210</div>
            <div>🕒 Monday - Friday: 9 AM - 5 PM</div>
            <div>🕘 Saturday: 10 AM - 3 PM</div>
            <div>❌ Sunday: Closed</div>
          </div>
          <div className="contact-right">
            <form onSubmit={Coninf}>
              <input onChange={contect} name='name' type="text" placeholder="Your Name" className="contact-input" />
              <input onChange={contect} name='email' type="email" placeholder="Your Email" className="contact-input" />
              <textarea onChange={contect} name='info' placeholder="Your Message" className="contact-input" rows="5"></textarea>
              <button type='submit'> Submit</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
