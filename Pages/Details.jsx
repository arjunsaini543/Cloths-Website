import "../Css/Details.css";
// import starIcon from "../assets/star_icon.png";
import { useParams, useOutletContext } from "react-router-dom";
import men_cateogary from "../public/Men.js";
import Kcateogary from "../public/Kids.js";
import Wcateogary from "../public/Women.js";
import new_collections from "../public/new_collections.js";
import { useState } from "react";

const Details = () => {
  const [activetab, setactivetab] = useState("description");
  const { id } = useParams();
  const { itemcount, handleAdd, handleRemove } = useOutletContext();

  const allItems = [
    ...men_cateogary,
    ...Kcateogary,
    ...Wcateogary,
    ...new_collections,
  ];

  const product = allItems.find((item) => String(item.id) === id);
  const count = itemcount[product?.id] || 0;

  const handleWithAlert = (id) => {
    const wasincart = itemcount[id] || 0;
    handleAdd(id);
    if (wasincart === 0) {
      alert("✅ Your item is added to cart successfully!");
    }
  };

  if (!product) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        No product found
      </div>
    );
  }

  return (
    <>
      <div className="product-display">
        <div className="left-side">
          <div className="left-images">
            {[1, 2, 3, 4].map((_, i) => (
              <img key={i} src={product.image} />
            ))}
          </div>
        </div>

        <div className="right">
          <div className="details-product-img">
            <img className="right-img" src={product.image} alt="Main product" />
          </div>

          <div className="details-product-text">
            <h2 className="product-name" style={{ marginLeft: "10px" }}>
              {product.name}
            </h2>
            <p style={{ marginLeft: "10px" }}>⭐⭐⭐⭐⭐</p>

            <p>
              <span
                style={{ textDecoration: "line-through", color: "#888" }}
                className="old-price"
              >
                ${product.old_price}
              </span>{" "}
              <span className="new-price" style={{ color: "green" }}>
                ${product.new_price}
              </span>
            </p>
            <h6 className="mt-4" style={{ marginLeft: "10px" }}>
              A lighteight usally knitted pulover t-short,close fitting with a
              roung <br /> neckline and hort sleves warm as an undershirt and
              garments.
            </h6>
            <h5 style={{ marginLeft: "10px", marginTop: "10px" }}>
              Select size
            </h5>
            <div className="all-sizes">
              <div className="size">S</div>
              <div className="size">M</div>
              <div className="size">L</div>
              <div className="size">XL</div>
              <div className="size">XXL</div>
            </div>

            {count === 0 ? (
              <button
                className="cart-btn"
                onClick={() => handleWithAlert(product.id)}
              >
                <i className="fa-solid fa-cart-shopping"></i> Add to cart
              </button>
            ) : (
              <div className="add-remove">
                <button className="add" onClick={() => handleAdd(product.id)}>
                  <img
                    className="add-img"
                    src="/add_icon_green.png"
                    style={{ width: "38px" }}
                    alt="add"
                  />
                </button>
                <span className="count" style={{ padding: "0 10px" }}>
                  {count}
                </span>
                <button
                  className="remove"
                  onClick={() => handleRemove(product.id)}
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
        </div>
      </div>
      <div className="tab-container">
        <div className="tab-buttons">
          <button
            className={`tab ${activetab === "description" ? "active" : ""}`}
            onClick={() => setactivetab("description")}
          >
            Description
          </button>
          <button
            className={`tab ${activetab === "reviews" ? "active" : ""}`}
            onClick={() => setactivetab("reviews")}
          >
            Reviews (122)
          </button>
        </div>

        <div
          id="description"
          className={`tab-content ${
            activetab === "description" ? "active" : ""
          }`}
        >
          <p>
            An e-commerce website is an online platform that facilitates the
            buying and selling of products or services over the internet. It
            serves as a virtual marketplace where businesses and individuals can
            showcase their products, interact with customers, and conduct
            transactions without the need for a physical presence.
          </p>
          <p>
            E-commerce websites typically display products or services along
            with detailed descriptions, images, prices, and any available
            variations (e.g., sizes, colors).
          </p>
        </div>

        <div
          id="reviews"
          className={`tab-content ${activetab === "reviews" ? "active" : ""}`}
        >
          <p>
            🌟 Review <br /> ⭐⭐⭐⭐☆ “The shirt fits perfectly and feels
            really comfortable on the skin. The material is breathable and ideal
            for summer. The color was exactly like shown in the picture. Only
            issue is it wrinkles a bit after washing.”
          </p>
          <p>
            🌟 Review <br /> ⭐⭐⭐⭐☆ “The shirt fits perfectly and feels
            really comfortable on the skin. The material is breathable and ideal
            for summer. The color was exactly like shown in the picture. Only
            issue is it wrinkles a bit after washing.”
          </p>
          <p>
            🌟 Review <br /> ⭐⭐⭐⭐☆ “The shirt fits perfectly and feels
            really comfortable on the skin. The material is breathable and ideal
            for summer. The color was exactly like shown in the picture. Only
            issue is it wrinkles a bit after washing.”
          </p>
          <p>
            🌟 Review <br /> ⭐⭐⭐⭐☆ “The shirt fits perfectly and feels
            really comfortable on the skin. The material is breathable and ideal
            for summer. The color was exactly like shown in the picture. Only
            issue is it wrinkles a bit after washing.”
          </p>
        </div>
      </div>

      <div className="related-container">
        <h2 className="h2-relate">Related Products</h2>
        <div className="coll-hr mb-5" />

        <div className="related-products-grid">
          {new_collections.map((item, index) => {
            const count = itemcount[item.id] || 0;
            return (
              <div className="men-con" key={index}>
                <img
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    window.location.href = `/details/${item.id}`;
                  }}
                  src={item.image}
                  style={{
                    width: "250px",
                    borderRadius: "1rem",
                    cursor: "pointer",
                  }}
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
      </div>
    </>
  );
};

export default Details;
