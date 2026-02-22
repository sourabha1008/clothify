import { useEffect, useState, useMemo } from "react";

const Cart = () => {
  const [cartdata, setcartdata] = useState([]);

  const [info, setinfo] = useState({
    Address: "",
    DeliveryPoint: "",
    PhoneNo: "",
  });

  const [paymentmethod, setPayment] = useState("COD");
  const [showAddress, setShowAddress] = useState(false);

  useEffect(() => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    setcartdata(cart);
  }, []);

  let delition = (index) => {
    let updatedCart = cartdata.filter((item, i) => i !== index);
    setcartdata(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  let address = (e) => {
    let { name, value } = e.target;
    setinfo((pre) => ({ ...pre, [name]: value }));
  };

  const priceDetails = useMemo(() => {
    let subtotal = cartdata.reduce((t, i) => t + i.price * i.qty, 0);
    let discount = subtotal > 1000 ? subtotal * 0.1 : 0;
    let tax = (subtotal - discount) * 0.02;
    let total = subtotal - discount + tax;

    return {
      subtotal: Math.round(subtotal),
      discount: Math.round(discount),
      tax: Math.round(tax),
      total: Math.round(total),
    };
  }, [cartdata]);

  let saveaddress = () => {
    alert("Address Saved!");
    setShowAddress(false);
  };

  let placeOrder = async () => {
    let token = localStorage.getItem("token");

    let orderData = {
      pricing: priceDetails,
      payment: paymentmethod,
      cartdata: cartdata,
      address: info,
    };

    await fetch("http://localhost:4000/placeorder", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(orderData),
    });

    alert("Order placed!");
    localStorage.removeItem("cart");
    setcartdata([]);
  };

  if (cartdata.length === 0) {
    return <h2 className="empty">No Cart Data Found</h2>;
  }

  return (
    <>
      <style>{`
        .cart-wrapper {
          display: flex;
          justify-content: space-between;
          max-width: 1100px;
          margin: 30px auto;
          gap: 30px;
        }

        .cart-left {
          width: 60%;
        }

        .cart-item {
          display: flex;
          background: #fff;
          border: 1px solid #ddd;
          padding: 10px;
          border-radius: 12px;
          margin-bottom: 20px;
        }

        /* 🔥 FIXED — IMAGE WILL NOT ZOOM NOW */
        .item-img {
          width: 300px;
          height: 300px;
          object-fit: contain;   /* FULL IMAGE WITHOUT ZOOM */
          background: #f2f2f2;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #ccc;
        }

        .item-info {
          margin-left: 20px;
        }
        
        .price {
          color: green;
          font-size: 20px;
          font-weight: bold;
        }

        .remove-btn {
          margin-top: 10px;
          padding: 8px 15px;
          background: red;
          color: white;
          border: none;
          cursor: pointer;
          border-radius: 8px;
        }

        .cart-right {
          width: 35%;
          padding: 20px;
          border: 1px solid #ddd;
          background: white;
          border-radius: 12px;
          position: sticky;
          top: 10px;
        }

        .address-box {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .address-popup {
          margin-top: 10px;
          border: 1px solid #ccc;
          padding: 15px;
          background: #fafafa;
          border-radius: 10px;
        }

        .address-popup input {
          width: 100%;
          margin-bottom: 10px;
          padding: 8px;
        }

        .change-btn, .save-btn, .place-btn {
          padding: 10px 15px;
          border-radius: 8px;
          cursor: pointer;
          border: none;
        }

        .change-btn {
          background: blue;
          color: white;
        }

        .save-btn {
          width: 100%;
          background: blue;
          color: white;
          margin-top: 10px;
        }

        .place-btn {
          width: 100%;
          margin-top: 20px;
          background: purple;
          color: white;
          font-size: 16px;
        }

        .price-box p {
          display: flex;
          justify-content: space-between;
        }

        .green {
          color: green;
        }

        .total {
          font-size: 18px;
          font-weight: bold;
        }

        .empty {
          text-align: center;
          margin-top: 50px;
        }

        .payment-select {
          width: 100%;
          padding: 14px;
          font-size: 18px;
          border-radius: 12px;
          border: 1px solid #777;
          margin-top: 10px;
          background: #f4f4f4;
          font-weight: 600;
          outline: none;
        }

        .payment-select:focus {
          border: 2px solid black;
          background: white;
        }
      `}</style>

      <div className="cart-wrapper">
        <div className="cart-left">
          {cartdata.map((data, index) => (
            <div className="cart-item" key={index}>
              <img
                src={`http://localhost:4000/productimg/${data.imgname}`}
                className="item-img"
              />

              <div className="item-info">
                <h3>{data.name}</h3>
                <p className="price">₹{data.price}</p>
                <p>Qty: {data.qty}</p>

                <button className="remove-btn" onClick={() => delition(index)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-right">
          <h2>Order Summary</h2><br />

          <div className="section">
            <label>Address:</label><br />
            <div className="address-box">
              <p>{info.Address || "No Address Added"}</p>
              <button className="change-btn" onClick={() => setShowAddress(!showAddress)}>
                Change
              </button><br /><br />
            </div>

            {showAddress && (
              <div className="address-popup">
                <input type="text" name="Address" placeholder="Address" onChange={address} />
                <input type="text" name="DeliveryPoint" placeholder="Delivery Point" onChange={address} />
                <input type="text" name="PhoneNo" placeholder="Phone No" onChange={address} />

                <button className="save-btn" onClick={saveaddress}>
                  Save Address
                </button><br />
              </div>
            )}
          </div><br /><br />

          <div className="section">
            <label>Payment Method</label><br />
            <select
              value={paymentmethod}
              onChange={(e) => setPayment(e.target.value)}
              className="payment-select"
            >
              <option value="COD">Cash On Delivery</option>
              <option value="Online">Online Payment</option>
            </select><br />
          </div><br /><br />

          <div className="section price-box">
            <p><span>Discount:</span> <b className="green">-₹{priceDetails.discount}</b></p>
            <p><span>Price:</span> <b>₹{priceDetails.subtotal}</b></p>
            <p><span>Discount:</span> <b className="green">-₹{priceDetails.discount}</b></p>
            <p><span>Tax (2%):</span> <b>₹{priceDetails.tax}</b></p>
            <hr />
            <p><span>Discount:</span> <b className="green">-₹{priceDetails.discount}</b></p>
            <p className="total">
              <span>Total Amount:</span> <b>₹{priceDetails.total}</b>
            </p>
          </div>

          <button className="place-btn" onClick={placeOrder}>
            Place Order
          </button>
        </div><br />
      </div>
    </>
  );
};

export default Cart;
