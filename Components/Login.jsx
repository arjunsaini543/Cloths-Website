import React, { useState } from "react";
import "../Css/Login.css";

const Login = ({ setisopen }) => {
  const [current, setcurrent] = useState("login");

  const togglebtn = () => {
    setcurrent(current === "login" ? "signup" : "login");
  };

  return (
    <div className="login-overlay">
      <div className="login-container">
        <div className="uper-content">
          <h4>{current === "login" ? "Login" : "Sign Up"}</h4>
          <button className="close-btn" onClick={() => setisopen(false)}>
            ×
          </button>
        </div>

        <form className="mid-content">
          <label htmlFor="email">Email</label>
          <input
            type="text"
            id="email"
            required
            placeholder="Enter your email"
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            required
            placeholder="Password"
          />

          {current === "signup" && (
            <div className="confirm-pass">
              <label htmlFor="confirm-password">Confirm Password</label>
              <input
                required
                type="password"
                id="confirm-password"
                placeholder="Confirm password"
              />
            </div>
          )}

          <button type="submit" className="submit-btn">
            {current === "login" ? "Login" : "Sign Up"}
          </button>

          <p className="toggle-text">
            {current === "login"
              ? "Don't have an account?"
              : "Already have an account?"}{" "}
            <button type="button" className="toggle-btn" onClick={togglebtn}>
              {current === "login" ? "Sign Up" : "Login"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
