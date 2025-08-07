import "../Css/Exclusive.css";

const Exclusive = () => {
  return (
    <>
      <section>
        <div className="exc-main-container">
          <div className="exc-text">
            <h1>
              Exclusive <br /> offers For You
            </h1>
            <h6>ONLY ON BEST SELLER PRODUCTS</h6>
            <button className="exc-btn">Check now</button>
          </div>
          <div className="exc-image-div">
            <img
              className="exc-image"
              src="./exclusive_image.png"
              style={{ width: "250px" }}
              alt=""
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Exclusive;
