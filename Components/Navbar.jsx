import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import Login from "./Login";
import { useEffect } from "react";
const Navbar = () => {
  const [isopen, setisopen] = useState(false);

  // ✅ call useOutletContext correctly and handle fallback
  const context = useOutletContext();
  const cartamount = context?.cartamount || (() => 0);

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  return (
    <>
      {isopen && <Login setisopen={setisopen} />}
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <Link className="nav-link" to="/">
            <img src="./logo.png" style={{ width: "50px" }} alt="logo" />
            Shopping-Center
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/men">
                  Men
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/women">
                  Women
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/kids">
                  Kids
                </Link>
              </li>
            </ul>

            <div className="btn-cart">
              <button className="login" onClick={() => setisopen(true)}>
                Login
              </button>
              <Link to="/cart" className="cart-icon-wrapper">
                <h4>
                  <i className="fa-solid fa-cart-shopping"></i>
                  <span className="cart-count">{cartamount()}</span>
                </h4>
              </Link>
              <button onClick={() => setDarkMode(!darkMode)}>
                {darkMode ? "☀️ Light" : "🌙 Dark"}
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
