import "./Checkout.css";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../../features/pizzacart/cartSlice";

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { currentUser } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart.cartItems);

  const [formData, setFormData] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: "",
    address: "",
    payment: "Cash on Delivery",
  });

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.phone || !formData.address) {
      alert("Please fill all fields");
      return;
    }

    const orders =
      JSON.parse(localStorage.getItem(`orders_${currentUser.email}`)) || [];

    const newOrder = {
      id: Date.now(),
      customer: formData,
      items: cartItems,
      total,
      date: new Date().toLocaleString(),
    };

    orders.push(newOrder);

    localStorage.setItem(`orders_${currentUser.email}`, JSON.stringify(orders));

    dispatch(clearCart());

    alert("Order Placed Successfully");

    navigate("/feedback");
  };

  return (
    <div className="checkout-container">
      <div className="checkout-card">
        <h1>Checkout</h1>

        <form onSubmit={handleSubmit}>
          <label>Name</label>

          <input type="text" value={formData.name} readOnly />

          <label>Email</label>

          <input type="email" value={formData.email} readOnly />

          <label>Mobile Number</label>

          <input
            type="tel"
            placeholder="Enter Mobile Number"
            value={formData.phone}
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
          />

          <label>Address</label>

          <textarea
            rows="4"
            placeholder="Delivery Address"
            value={formData.address}
            onChange={(e) =>
              setFormData({
                ...formData,
                address: e.target.value,
              })
            }
          />

          <label>Payment Method</label>

          <select
            value={formData.payment}
            onChange={(e) =>
              setFormData({
                ...formData,
                payment: e.target.value,
              })
            }
          >
            <option>Cash on Delivery</option>
            <option>UPI</option>
            <option>Credit Card</option>
            <option>Debit Card</option>
          </select>

          <h2>Total : ₹{total}</h2>

          <button type="submit">Place Order</button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
