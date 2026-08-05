import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, password } = formData;

  
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

   
    const users = JSON.parse(localStorage.getItem("users")) || [];

    
    const userExists = users.find((user) => user.email === email);

    if (userExists) {
      alert("Email already registered");
      return;
    }

    
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
    };

    
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful");

    
    setFormData({
      name: "",
      email: "",
      password: "",
    });

   
    navigate("/login");
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Create Account</h2>
        <p>Register to order delicious pizzas 🍕</p>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              value={formData.name}
          
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
            />
          </div>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              autoComplete="new-password"
              value={formData.password}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value,
                })
              }
            />
          </div>

          <button type="submit" className="register-btn">
            Register
          </button>
        </form>

        <p className="login-text">
          Already have an account?
          <Link to="/login">
            <span> Login</span>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
