import "./orderPizza.css";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import pizzas from "../../data/Pizzadata";
import { addToCart } from "../../features/pizzacart/cartSlice";

const OrderPizza = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoggedIn } = useSelector((state) => state.auth);

  const handleAddToCart = (pizza) => {
    if (!isLoggedIn) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    const normalPizza = {
      id: pizza.id,
      name: pizza.name,
      image: pizza.image,
      type: pizza.type,

      basePrice: pizza.price,
      ingredientsPrice: 0,
      price: pizza.price,

      ingredients: pizza.ingredients,
      toppings: pizza.topping,

      quantity: 1,
      isCustom: false,
    };

    dispatch(addToCart(normalPizza));

    alert(`${pizza.name} added to cart`);
  };

  return (
    <div className="order-container">
      <div className="pizza-list">
        {pizzas.map((pizza) => (
          <div className="pizza-card" key={pizza.id}>
            <div className="left-section">
              <h2>{pizza.name}</h2>

              <div
                className={`type-box ${
                  pizza.type === "veg" ? "veg" : "nonveg"
                }`}
              ></div>

              <p className="price">₹{pizza.price}</p>
            </div>

            {/* Middle */}
            <div className="middle-section">
              <span className="description">{pizza.description}</span>

              <h4>Ingredients</h4>
              <p>{pizza.ingredients.join(", ")}</p>

              <h4>Toppings</h4>
              <p>{pizza.topping.join(", ")}</p>
            </div>

            <div className="right-section">
              <img src={pizza.image} alt={pizza.name} />

              <button
                className="add-btn"
                onClick={() => handleAddToCart(pizza)}
              >
                Add To Cart
              </button>

              <Link to={`/buildpizza/${pizza.id}`} className="customize-link">
                Customize Pizza
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderPizza;
