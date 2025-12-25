import "./Item.css";
import { useParams, useNavigate } from "react-router-dom";
import { useBooks } from "../../context/BooksContext";
import Badge from "../../components/Badge/Badge";
import Select from "../../components/Select/Select";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";
import { useState, useMemo } from "react";

import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/actions";

export default function Item() {
  const { id } = useParams();
  const nav = useNavigate();
  const { books } = useBooks();
  const dispatch = useDispatch();

  const book = useMemo(
    () => books.find((b) => String(b.id) === String(id)),
    [books, id]
  );

  const [count, setCount] = useState(1);
  const [format, setFormat] = useState(book?.format || "paper");

  if (!book) {
    return (
      <div className="container item">
        <h2>Book not found</h2>
        <PrimaryButton className="ghost" onClick={() => nav("/catalog")}>
          Go back
        </PrimaryButton>
      </div>
    );
  }

  const formatOptions = [
    { value: "paper", label: "Paperback" },
    { value: "hard", label: "Hardcover" },
    { value: "ebook", label: "eBook" },
    { value: "audio", label: "Audiobook" },
  ];

  const handleAdd = () => {
    dispatch(addToCart(book, format, count));
    alert(`Added "${book.title}" to cart`);
  };

  return (
    <div className="container item">
      <div className="item__grid">
        <div className="item__img">
          <img src={book.image} alt={book.title} />
        </div>

        <div className="item__info">
          <div className="item__badges">
            <Badge>{book.genre}</Badge>
            <Badge>{book.year}</Badge>
          </div>

          <h1 className="item__title">{book.title}</h1>
          <p className="item__desc">{book.description}</p>

          <div className="item__fields">
            <div className="field">
              <label>Countable field</label>
              <input
                type="number"
                min="1"
                value={count}
                onChange={(e) =>
                  setCount(Math.max(1, Number(e.target.value) || 1))
                }
              />
            </div>

            <div className="field">
              <label>Selectable field</label>
              <Select
                value={format}
                options={formatOptions}
                onChange={(e) => setFormat(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="item__bottom">
        <div className="item__price">
          Price: <b>${Number(book.price).toFixed(2)}</b>
        </div>

        <div className="item__actions">
          <PrimaryButton className="ghost" onClick={() => nav(-1)}>
            Go back
          </PrimaryButton>

          <PrimaryButton onClick={handleAdd}>
            Add to cart
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
