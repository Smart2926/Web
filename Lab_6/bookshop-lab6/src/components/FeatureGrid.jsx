import { Link } from "react-router-dom";
import { featuredBooks } from "../data/featured";

export default function FeatureGrid(){
  return (
    <section id="featured" className="features container">
      <div className="tiles">
        {featuredBooks.map((book, i) => (
          <article key={book.id} className="card tile">
            <div className="tile__imgWrap">
              <img className="book-cover" src={book.image} alt={book.title} />
            </div>
            <h3 className="card__title">{book.title}</h3>
            <div className="card__meta">{book.author} · ${book.price}</div>
            <p className="tile__desc">{book.description}</p>
          </article>
        ))}
      </div>

      <div className="tiles__cta">
        <Link to="/catalog" className="btn">View more</Link>
      </div>
    </section>
  );
}
