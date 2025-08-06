import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <img src="./public/images/avataaars.svg" alt="avatar" className="avatar" />
      <h2>START FRAMEWORK</h2>
      <div className="divider">
        <span className="line"></span>
        <span className="star">★</span>
        <span className="line"></span>
      </div>
      <p>Graphic Artist - Web Designer - Illustrator</p>
    </section>
  );
}

export default Hero;
