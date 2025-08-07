import { useOutletContext } from "react-router-dom";
import "../Css/Checkout.Css";
import { Link } from "react-router-dom";
import men_cateogary from "../public/Men.js";
import Kcateogary from "../public/Kids.js";
import Wcateogary from "../public/Women.js";

const CheckoutPage = () => {
  const { itemcount, handleAdd, handleRemove } = useOutletContext();

  // Filter items that are actually in the cart
  const allItems = [...men_cateogary, ...Kcateogary, ...Wcateogary];

  // Filter only the items present in the cart
  const cartitems = allItems.filter((item) => itemcount[item.id]);

  const getTotalPrice = () =>
    cartitems.reduce(
      (total, item) => total + item.new_price * itemcount[item.id],
      0
    );

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>
      {cartitems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="checkout-list">
            {cartitems.map((item) => (
              <li key={item.id} className="checkout-item">
                <img src={item.image} alt={item.name} width={60} />
                <div>
                  <h5>{item.name}</h5>
                  <p>Quantity: {itemcount[item.id]}</p>
                  <p>
                    Price: ${(item.new_price * itemcount[item.id]).toFixed(2)}
                  </p>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item.id)}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>

          <h4>Total: ${getTotalPrice().toFixed(2)}</h4>
          <Link to="/Checkout/orderPage">
            <button className="btn btn-success w-100 mt-3">
              <i className="fa-solid fa-cart-shopping "></i>
              Place Order
            </button>
          </Link>
        </>
      )}
    </div>
  );
};

export default CheckoutPage;
