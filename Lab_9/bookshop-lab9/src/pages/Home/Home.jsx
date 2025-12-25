import "./Home.css";
import Hero from "../../components/Hero/Hero";
import ItemCard from "../../components/ItemCard/ItemCard";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";
import { useBooks } from "../../context/BooksContext";
import { useState } from "react";

export default function Home(){
  const { books } = useBooks();
  const [limit, setLimit] = useState(3);
  const visible = books.slice(0, limit);

  return (
    <>
      <Hero />
      <section id="featured" className="container homeFeatured">
        <div className="tiles">
          {visible.map(b => <ItemCard key={b.id} book={b} />)}
        </div>
        <div className="tiles__cta">
          {limit < books.length ? (
            <PrimaryButton onClick={() => setLimit(l => l + 3)}>View more</PrimaryButton>
          ) : (
            <div className="home__extra">
              <h3>More to explore</h3>
              <p>Hand-picked collections and fresh arrivals — keep reading.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
