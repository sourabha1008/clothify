import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "../component/Navbar.jsx";
import REG from "../page/REG.jsx";
import SignIn from "../page/SignIn.jsx";
import AddToCart from "../page/AddToCart.jsx";
import Tshart from "../page/Tshart.jsx";
import Productdetails from "../page/productdetails.jsx";
import Cart from "../page/cart.jsx";
import Pants from "../page/Pants.jsx";
import Footer from "../component/Footer.jsx";
import Home from "../page/Home.jsx";
function AppRouter() {
  return (
    <>
      <Router>
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/REG" element={<REG />} />
          <Route path="/SignIn" element={<SignIn />} />
          <Route path="/AddToCart" element={<AddToCart />} />
           <Route path="/Tshart" element={<Tshart/>} />
           <Route path="/Productdetails" element={<Productdetails/>} />
           <Route path="/Cart" element={<Cart/>} />
           <Route path="/Pants" element={<Pants/>} />
           </Routes>
           </Router>
           <Footer/>
    </>
  
  );
}

export default AppRouter;
