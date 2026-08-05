
import "./BuildPizza.css";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import pizzas from "../../data/Pizzadata";
import ingredients from "../../data/ingredients";

import { useDispatch } from "react-redux";
import { addToCart } from "../../features/pizzacart/cartSlice";

// Change this path according to your project
import basePizzaImage from "../../assets/basepizza.jpeg";

const BuildPizza = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  let pizza;

  // Existing Pizza Customize
  if (id) {
    pizza = pizzas.find((item) => String(item.id) === String(id));

    if (!pizza) {
      return <h2>Pizza Not Found</h2>;
    }
  } else {
    // Build Your Pizza
    pizza = {
      id: 0,
      name: "Build Your Pizza",
      image: basePizzaImage,
      type: "veg",
      price: 199,
    };
  }

  const [selectedIngredients, setSelectedIngredients] = useState([]);

  const handleIngredient = (ingredient) => {
    const exists = selectedIngredients.some(
      (item) => item.id === ingredient.id,
    );

    if (exists) {
      setSelectedIngredients(
        selectedIngredients.filter((item) => item.id !== ingredient.id),
      );
    } else {
      setSelectedIngredients([...selectedIngredients, ingredient]);
    }
  };

  const ingredientsPrice = selectedIngredients.reduce(
    (total, item) => total + Number(item.price),
    0,
  );

  const totalPrice = Number(pizza.price) + Number(ingredientsPrice);

  const handleBuildPizza = () => {
    const customPizza = {
      id: Date.now(),

      originalPizzaId: id ? pizza.id : null,

      name: id ? `${pizza.name} (Custom)` : "Custom Pizza",

      image: pizza.image,

      type: pizza.type,

      basePrice: Number(pizza.price),

      ingredientsPrice,

      price: totalPrice,

      toppings: selectedIngredients,

      quantity: 1,

      isCustom: true,
    };

    dispatch(addToCart(customPizza));

    alert("Customized Pizza Added Successfully");

    navigate("/cart");
  };

  return (
    <div className="build-container">
      <div className="build-card">
        <h1>{pizza.name}</h1>

        <img
          src={pizza.image}
          alt={pizza.name}
          style={{
            width: "220px",
            display: "block",
            margin: "20px auto",
          }}
        />

        <p className="description">Select your favourite ingredients.</p>

        <h3>Base Price : ₹{pizza.price}</h3>

        <table className="ingredient-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Ingredient</th>
              <th>Price</th>
              <th>Select</th>
            </tr>
          </thead>

          <tbody>
            {ingredients.map((item) => (
              <tr key={item.id}>
                <td>
                  <img
                    src={item.image}
                    alt={item.tname}
                    className="ingredient-image"
                  />
                </td>

                <td>{item.tname}</td>

                <td>₹{item.price}</td>

                <td>
                  <input
                    type="checkbox"
                    checked={selectedIngredients.some(
                      (ing) => ing.id === item.id,
                    )}
                    onChange={() => handleIngredient(item)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="total-section">
          <h3>Base Price : ₹{pizza.price}</h3>

          <h3>Ingredients Price : ₹{ingredientsPrice}</h3>

          <h2>Total Price : ₹{totalPrice}</h2>

          <button className="build-btn" onClick={handleBuildPizza}>
            Add Customized Pizza
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuildPizza;