import "../Css/Newsletter.css";
const Newsletter = () => {
  return (
    <>
      <section>
        <div className="news-container">
          <div className="news-text">
            <h1>GET EXCLUSIVE OFFERS ON YOUR EMAIL</h1>
            <h6>Subscribe our Newsletter and stay updated</h6>
          </div>
          <div className="input-button">
            <input type="text" placeholder="Enter your email id" />
            <button className="news-button">Subscribe</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Newsletter;
