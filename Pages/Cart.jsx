import "../Css/Cart.css";
import { Link, useOutletContext } from "react-router-dom";
import men_cateogary from "../public/Men.js";
import Kcateogary from "../public/Kids.js";
import Wcateogary from "../public/Women.js";

const Cart = () => {
  const { itemcount, handleAdd, handleRemove } = useOutletContext();

  // Filter items that are actually in the cart
  const allItems = [...men_cateogary, ...Kcateogary, ...Wcateogary];

  // Filter only the items present in the cart
  const cartitems = allItems.filter((item) => itemcount[item.id]);

  const getTotalPrice = () => {
    return cartitems.reduce(
      (total, item) => total + item.new_price * itemcount[item.id],
      0
    );
  };

  return (
    <div className="cart-container">
      <h2> Your Cart</h2>

      {cartitems.length === 0 ? (
        <p>
          {" "}
          <i className="fa-solid fa-cart-shopping "></i> Your cart is empty.
        </p>
      ) : (
        <>
          {cartitems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-img" />
              <div className="cart-details">
                <h4>{item.name}</h4>
                <p>${item.new_price.toFixed(2)}</p>
                <div className="fooditemcounter">
                  <button onClick={() => handleRemove(item.id)}>
                    <img src="./remove_icon_red.png" alt="-" />
                  </button>
                  <span>{itemcount[item.id]}</span>
                  <button onClick={() => handleAdd(item.id)}>
                    <img src="./add_icon_green.png" alt="+" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          <hr />
          <h5 className="price">Total: ${getTotalPrice().toFixed(2)}</h5>
          <div className="button-container">
            <Link to="/Checkout">
              <button className="checkout-button">Checkout</button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
