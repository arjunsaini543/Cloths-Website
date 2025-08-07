import "../Css/Hero.css";
const Hero = () => {
  return (
    <section>
      <div className="hero-container">
        <div className="hero-text">
          <h6 className="hero-h6 mt-5">NEW ARRIVALS ONLY</h6>
          <h1 className="hero-h1">
            New <img src="./hand_icon.png" style={{ width: "60px" }} alt="" />{" "}
            <br /> Collections <br /> for Everyone
          </h1>
        </div>
        <div className="Image-div ">
          <img
            className="hero-Image"
            src="./hero_image.png"
            style={{ width: "360px" }}
            alt=""
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
