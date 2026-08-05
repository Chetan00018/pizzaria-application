// import "./Navbar.css";
// import { Link, useNavigate } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";

// import { logout } from "../../features/auth/authSlice";
// import { clearCart } from "../../features/pizzacart/cartSlice";

// function Navbar() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { currentUser, isLoggedIn } = useSelector((state) => state.auth);

//   const cartItems = useSelector((state) => state.cart.cartItems);

  
//   const totalItems = cartItems.reduce(
//     (total, item) => total + item.quantity,
//     0,
//   );

//   const handleLogout = () => {
//     localStorage.removeItem("currentUser");

//     dispatch(logout());
//     dispatch(clearCart());

//     navigate("/login");
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-left">
//         <h2 className="brand">Pizzeria</h2>

//         <Link to="/" className="logo-link">
//           <img src="/images/pizzaria.jpeg" alt="Pizza Logo" className="logo" />
//         </Link>

//         {isLoggedIn && (
//           <ul className="nav-links">
//             <li>
//               <Link to="/orderpizza">Order Pizza</Link>
//             </li>

//             <li>
//               <Link to="/custompizza">Build Your Pizza</Link>
//             </li>
//           </ul>
//         )}
//       </div>

//       <div className="nav-right">
//         {isLoggedIn ? (
//           <>
//             <span className="welcome-text">👋 Hello, {currentUser.name}</span>

//             <Link to="/cart">
//               <button className="cart-btn">
//                 🛒 Shopping Cart ({totalItems})
//               </button>
//             </Link>

//             <button className="logout-btn" onClick={handleLogout}>
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link to="/login">
//               <button className="login-btn">Login</button>
//             </Link>

//             <Link to="/register">
//               <button className="register-btn">Register</button>
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import { logout } from "../../features/auth/authSlice";
import { clearCart } from "../../features/pizzacart/cartSlice";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentUser, isLoggedIn } = useSelector(
    (state) => state.auth
  );

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleLogout = () => {
    localStorage.removeItem("currentUser");

    dispatch(logout());
    dispatch(clearCart());

    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <h2 className="brand">Pizzeria</h2>

        <Link to="/" className="logo-link">
          <img
            src="/images/pizzaria.jpeg"
            alt="Pizza Logo"
            className="logo"
          />
        </Link>

        {isLoggedIn && (
          <ul className="nav-links">
            <li>
              <Link to="/orderpizza">
                Order Pizza
              </Link>
            </li>

            <li>
              <Link to="/custompizza">
                Build Your Pizza
              </Link>
            </li>
          </ul>
        )}
      </div>

      <div className="nav-right">
        {isLoggedIn ? (
          <>
            <span className="welcome-text">
              👋 Hello, {currentUser.name}
            </span>

            <Link to="/cart">
              <button className="cart-btn">
                🛒 Shopping Cart ({totalItems})
              </button>
            </Link>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              <button className="login-btn">
                Login
              </button>
            </Link>

            <Link to="/register">
              <button className="register-btn">
                Register
              </button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
