import "./Item.css";
import { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBooks } from "../../context/BooksContext";
import Badge from "../../components/Badge/Badge";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";

export default function Item(){
  const { id } = useParams();
  const navigate = useNavigate();
  const { books } = useBooks();

  const book = useMemo(() => books.find(b => String(b.id) === String(id)), [books, id]);

  const [count, setCount] = useState(1);
  const [format, setFormat] = useState(book?.format || "paper");

  if (!book) {
    return (
      <div className="container item">
        <p>Item not found.</p>
        <PrimaryButton onClick={()=>navigate("/catalog")}>Back to catalog</PrimaryButton>
      </div>
    );
  }

  const handleAdd = () => {
    alert(`Added "${book.title}" × ${count} (${format})`);
  };

  return (
    <div className="container item">
      <div className="item__grid">
        <div className="item__media">
          <img src={book.image} alt={book.title} />
        </div>
        <div className="item__info">
          <div className="item__badges">
            <Badge>{book.genre}</Badge>
            <Badge>{book.format}</Badge>
          </div>
          <h1 className="item__title">{book.title}</h1>
          <p className="item__blurb">{book.blurb}</p>

          <div className="item__fields">
            <label className="field">
              <span className="field__label">Countable field</span>
              <input
                className="field__control"
                type="number"
                min={1}
                value={count}
                onChange={(e)=>setCount(Math.max(1, Number(e.target.value)))}
                placeholder="1..."
              />
            </label>

            <label className="field">
              <span className="field__label">Selectable field</span>
              <div className="selectWrap">
                <select className="field__control" value={format} onChange={(e)=>setFormat(e.target.value)}>
                  <option value="paper">Paperback</option>
                  <option value="hard">Hardcover</option>
                  <option value="ebook">eBook</option>
                  <option value="audio">Audiobook</option>
                </select>
                <span className="selectWrap__arrow">▾</span>
              </div>
            </label>
          </div>
        </div>
      </div>

      <div className="item__bottom">
        <div className="item__price">Price: <span>${book.price.toFixed(2)}</span></div>
        <div className="item__actions">
          <button className="btn ghost" onClick={()=>navigate(-1)}>Go back</button>
          <PrimaryButton onClick={handleAdd}>Add to cart</PrimaryButton>
        </div>
      </div>
    </div>
  );
}
