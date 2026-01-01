import "./Catalog.css";
import { useMemo, useState } from "react";
import { useBooks } from "../../context/BooksContext";
import ItemCard from "../../components/ItemCard/ItemCard";
import Select from "../../components/Select/Select";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";
import SearchBox from "../../components/SearchBox/SearchBox";

const norm = (s = "") =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\s+/g, " ")
    .trim();

const genreOptions = [
  { value: "all", label: "All genres" },
  { value: "fiction", label: "Fiction" },
  { value: "classic", label: "Classic" },
  { value: "fantasy", label: "Fantasy" },
  { value: "sci-fi", label: "Sci-Fi" },
];

const priceOptions = [
  { value: "all", label: "Any price" },
  { value: "0-10", label: "Under $10" },
  { value: "10-15", label: "$10 – $15" },
  { value: "15+", label: "$15+" },
];

const formatOptions = [
  { value: "all", label: "Any format" },
  { value: "paper", label: "Paperback" },
  { value: "hard", label: "Hardcover" },
  { value: "ebook", label: "eBook" },
  { value: "audio", label: "Audiobook" },
];

export default function Catalog() {
  const { books } = useBooks();

  const [q, setQ] = useState("");
  const [qKey, setQKey] = useState("");
  const [genre, setGenre] = useState("all");
  const [price, setPrice] = useState("all");
  const [format, setFormat] = useState("all");

  const onSearchChange = (e) => {
    const next = e.target.value;
    const nextKey = norm(next);
    setQ(next);
    if (nextKey !== qKey) setQKey(nextKey); // пробіли без змін тексту не впливають на результати
  };

  const filtered = useMemo(() => {
    const tokens = qKey ? qKey.split(" ") : [];

    return books.filter((b) => {
      const hay = norm(`${b.title} ${b.author}`);

      const queryOk =
        tokens.length === 0 || tokens.every((t) => hay.includes(t));

      const genreOk = genre === "all" || b.genre === genre;
      const formatOk = format === "all" || b.format === format;

      let priceOk = true;
      if (price === "0-10") priceOk = b.price < 10;
      else if (price === "10-15") priceOk = b.price >= 10 && b.price <= 15;
      else if (price === "15+") priceOk = b.price > 15;

      return queryOk && genreOk && formatOk && priceOk;
    });
  }, [books, qKey, genre, price, format]);

  return (
    <div className="container catalog">
      <div className="catalog__toolbar">
        <div className="catalog__filters">
          <Select
            label="Genre"
            options={genreOptions}
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          />
          <Select
            label="Price"
            options={priceOptions}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <Select
            label="Format"
            options={formatOptions}
            value={format}
            onChange={(e) => setFormat(e.target.value)}
          />
        </div>

        <div className="catalog__searchApply">
          <SearchBox
            placeholder="Search by title or author…"
            value={q}
            onChange={onSearchChange}
          />
          <PrimaryButton className="ghost">Apply</PrimaryButton>
        </div>
      </div>

      <div className="catalog__grid">
        {filtered.map((b) => (
          <ItemCard key={b.id} book={b} />
        ))}
      </div>
    </div>
  );
}
