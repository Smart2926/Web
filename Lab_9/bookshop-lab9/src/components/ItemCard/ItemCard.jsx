import "./ItemCard.css";
import PrimaryButton from "../PrimaryButton/PrimaryButton";

export default function ItemCard({ book }){
  return (
    <article className="card itemcard">
      <div className="itemcard__img">
        <img
  src={book.image}
  alt={book.title}
  onError={(e) => {
    e.currentTarget.src = "/images/placeholder-book.jpg";
  }}
/>

      </div>
      <div className="itemcard__body">
        <h3 className="itemcard__title">{book.title}</h3>
        <div className="itemcard__author">{book.author}</div>
        <p className="itemcard__blurb">{book.blurb}</p>
      </div>
      <div className="itemcard__footer">
        <div className="itemcard__priceRow">
          <span className="itemcard__priceLabel">Price :</span>
          <span className="itemcard__price">${book.price}</span>
        </div>
        <PrimaryButton to={`/item/${book.id}`} className="itemcard__cta">View more</PrimaryButton>
      </div>
    </article>
  );
}
