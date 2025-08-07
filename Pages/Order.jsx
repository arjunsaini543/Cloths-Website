import { useState } from "react";
import "../Css/Order.css";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import men_cateogary from "../public/Men.js";
import Kcateogary from "../public/Kids.js";
import Wcateogary from "../public/Women.js";

const Order = () => {
  const { itemcount, handleAdd, handleRemove } = useOutletContext();

  const navigate = useNavigate("/");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "Cash on Delivery",
  });

  // All products
  const allItems = [...men_cateogary, ...Kcateogary, ...Wcateogary];

  // Filter items in cart
  const cartitems = allItems.filter((item) => itemcount[item.id]);

  // Calculate total price
  const getTotalPrice = () => {
    return cartitems.reduce(
      (total, item) => total + item.new_price * itemcount[item.id],
      0
    );
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      alert("Please fill in all required fields.");
      return;
    }

    // Normally, send formData + cartitems to backend
    alert("✅ Order placed successfully!");
    console.log("Order Details:", formData, cartitems);
  };

  return (
    <div className="place-order-section">
      <h2>Place Your Order</h2>
      <form className="place-order-form" onSubmit={handlePlaceOrder}>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          placeholder="Your full name"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Phone:</label>
        <input
          type="tel"
          name="phone"
          placeholder="Mobile number"
          value={formData.phone}
          onChange={handleChange}
        />

        <label>Address:</label>
        <textarea
          name="address"
          placeholder="Delivery address"
          value={formData.address}
          onChange={handleChange}
        />

        <label>Payment Method:</label>
        <select name="payment" value={formData.payment} onChange={handleChange}>
          <option value="Cash on Delivery">Cash on Delivery</option>
          <option value="UPI">UPI</option>
          <option value="Credit Card">Credit Card</option>
        </select>

        <h4>Total: ${getTotalPrice().toFixed(2)}</h4>

        <button
          type="submit"
          className="submit-order-btn"
          onClick={() => {
            setTimeout(() => {
              navigate("/");
            }, 2000);
          }}
        >
          <i
            className="fa-solid fa-cart-shopping"
            style={{ marginRight: "8px" }}
          ></i>
          Confirm Order
        </button>
      </form>
    </div>
  );
};

export default Order;
