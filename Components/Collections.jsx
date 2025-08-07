import new_collections from "../public/new_collections.js";
import "../Css/Collections.css";
import { useNavigate, useOutletContext } from "react-router-dom";

const Collections = () => {
  const { itemcount, handleAdd, handleRemove } = useOutletContext();
  const navigate = useNavigate();
  const handleWithAlert = (id) => {
    const wasincart = itemcount[id] || 0;
    handleAdd(id);
    if (wasincart === 0) {
      alert("✅ Your item is added to cart successfully!");
    }
  };
  return (
    <>
      <section>
        <div className="coll-text">
          <h1>NEW COLLECTIONS</h1>
          <div className="coll-hr" />
        </div>
        <div className="men-container">
          {new_collections.map((item, index) => {
            const count = itemcount[item.id] || 0; // ✅ Move this inside map

            return (
              <div className="men-content" key={index}>
                <img
                  onClick={() => {
                    navigate(`/details/${item.id}`);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  src={item.image}
                  style={{ width: "250px", borderRadius: "1rem" }}
                  alt=""
                />
                <h5>{item.name}</h5>
                <h6>${item.new_price}</h6>
                <h6 style={{ textDecoration: "line-through", color: "#888" }}>
                  ${item.old_price}
                </h6>

                {count === 0 ? (
                  <button
                    className="cart-btn"
                    onClick={() => handleWithAlert(item.id)}
                  >
                    <i className="fa-solid fa-cart-shopping"></i>
                    add to cart
                  </button>
                ) : (
                  <div className="add-remove">
                    <button className="add" onClick={() => handleAdd(item.id)}>
                      <img
                        className="add-img"
                        src="/add_icon_green.png"
                        style={{ width: "38px" }}
                        alt="add"
                      />
                    </button>
                    <span
                      className="count"
                      style={{ paddingRight: "10px", paddingLeft: "10px" }}
                    >
                      {count}
                    </span>
                    <button
                      className="remove"
                      onClick={() => handleRemove(item.id)}
                    >
                      <img
                        className="remove-img"
                        src="/remove_icon_red.png"
                        style={{ width: "38px" }}
                        alt="remove"
                      />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default Collections;
