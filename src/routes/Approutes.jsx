import { Route, Routes } from "react-router-dom";

import Home from "../components/Home/Home.jsx";
import Register from "../pages/Register/Register";
import Login from "../pages/Login/Login";
import OrderPizza from "../components/OrderPizza/OrderPizza";
import BuildPizza from "../components/BuildPizza/BuildPizza";
import Cart from "../pages/Cart/Cart.jsx";
import Checkout from "../pages/checkout/Checkout";
import Feedback from "../pages/Feedback/Feedback";

const Approutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/orderpizza" element={<OrderPizza />} />

      <Route path="/buildpizza/:id" element={<BuildPizza />} />

      <Route path="/custompizza" element={<BuildPizza />} />

      <Route path="/cart" element={<Cart />} />

      <Route path="/checkout" element={<Checkout />} />

      <Route path="/feedback" element={<Feedback />} />
    </Routes>
  );
};

export default Approutes;
