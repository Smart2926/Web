import { Link } from "react-router-dom";

export default function Hero(){
  return (
    <section className="hero container">
      <div className="hero__img">
        <img src="https://picsum.photos/seed/hero-books/880/560" alt="Books on a shelf" />
      </div>

      <div className="hero__text">
        <h1>Discover books you’ll love</h1>
        <p>
          From timeless classics to fresh bestsellers — curated reads for every mood.
          Fast delivery, fair prices, zero hassle.
        </p>
        <div className="hero__cta">
          <Link to="/catalog" className="btn">Browse Catalog</Link>
          <a className="btn ghost" href="#featured">Learn more</a>
        </div>
      </div>
    </section>
  );
}
