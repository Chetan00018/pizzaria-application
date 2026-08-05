import "./Cart.css";
import { useSelector, useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../../features/pizzacart/cartSlice";
import { useNavigate } from "react-router-dom";
import vegIcon from "../../assets/veg.png";
import nonVegIcon from "../../assets/nonveg.png";
const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.cartItems);

  // Base Pizza Total
  const pizzaTotal = cartItems.reduce(
    (total, item) => total + item.basePrice * item.quantity,
    0,
  );

  // Ingredients Total
  const ingredientTotal = cartItems.reduce(
    (total, item) => total + (item.ingredientsPrice || 0) * item.quantity,
    0,
  );

  // Grand Total
  const grandTotal = pizzaTotal + ingredientTotal;

  return (
    <div className="cart-container">
      <div className="cart-left">
        <div className="cart-header">
          <h2>My Cart</h2>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your Cart is Empty 🍕</h2>
          </div>
        ) : (
          cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="cart-info">
                <div className="pizza-title">
                  <img
                    src={item.type === "veg" ? vegIcon : nonVegIcon}
                    alt={item.type}
                    className="pizza-type-icon"
                  />

                  <h3>{item.name}</h3>
                </div>
                {item.isCustom ? (
                  <>
                    <p>
                      <strong>Base Price :</strong> ₹{item.basePrice}
                    </p>

                    <p>
                      <strong>Ingredients :</strong> ₹{item.ingredientsPrice}
                    </p>

                    <p>
                      <strong>Total Price :</strong> ₹{item.price}
                    </p>

                    <h4>Selected Ingredients</h4>

                    <p>
                      {item.toppings.length > 0
                        ? item.toppings.map((t) => t.tname).join(", ")
                        : "No Ingredients"}
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      <strong>Price :</strong> ₹{item.price}
                    </p>

                    <h4>Ingredients</h4>

                    <p>{item.ingredients.join(", ")}</p>

                    <h4>Toppings</h4>

                    <p>{item.toppings.join(", ")}</p>
                  </>
                )}
              </div>

              <div className="cart-qty">
                <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                  -
                </button>

                <span>{item.quantity}</span>

                <button onClick={() => dispatch(increaseQuantity(item.id))}>
                  +
                </button>
              </div>

              <div className="cart-total">₹{item.price * item.quantity}</div>

              <button
                className="delete-btn"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                🗑
              </button>
            </div>
          ))
        )}

        {cartItems.length > 0 && (
          <div className="subtotal">
            <h2>Sub Total : ₹{grandTotal}</h2>
          </div>
        )}
      </div>

      <div className="cart-right">
        <div className="summary-card">
          <h3>Order Summary</h3>

          <div className="summary-row">
            <span>Pizza Total</span>

            <span>₹{pizzaTotal}</span>
          </div>

          <div className="summary-row">
            <span>Ingredients</span>

            <span>₹{ingredientTotal}</span>
          </div>

          <hr />

          <div className="summary-total">
            <span>Total</span>

            <span>₹{grandTotal}</span>
          </div>
        </div>

        <div className="summary-buttons">
          <button className="pay-btn" onClick={() => navigate("/checkout")}>
            Pay
          </button>

          <button className="clear-btn" onClick={() => dispatch(clearCart())}>
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
