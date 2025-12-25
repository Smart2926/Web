import "./Catalog.css";
import { useEffect, useMemo, useState } from "react";
import ItemCard from "../../components/ItemCard/ItemCard";
import Select from "../../components/Select/Select";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";
import SearchBox from "../../components/SearchBox/SearchBox";
import Loader from "../../components/Loader/Loader";
import { getBooks } from "../../api/booksApi";

const norm = (s="") =>
  s.toLowerCase().normalize("NFKD").replace(/\s+/g," ").trim();

const genreOptions = [
  { value:"all",label:"All genres" },
  { value:"fiction",label:"Fiction" },
  { value:"classic",label:"Classic" },
  { value:"fantasy",label:"Fantasy" },
  { value:"sci-fi",label:"Sci-Fi" }
];

const priceOptions = [
  { value:"all",label:"Any price" },
  { value:"0-10",label:"Under $10" },
  { value:"10-15",label:"$10 – $15" },
  { value:"15+",label:"$15+" }
];

const formatOptions = [
  { value:"all",label:"Any format" },
  { value:"paper",label:"Paperback" },
  { value:"hard",label:"Hardcover" },
  { value:"ebook",label:"eBook" },
  { value:"audio",label:"Audiobook" }
];

export default function Catalog(){
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [q, setQ] = useState("");
  const [qKey, setQKey] = useState("");
  const [genre, setGenre] = useState("all");
  const [price, setPrice] = useState("all");
  const [format, setFormat] = useState("all");

  const onSearchChange = (e) => {
    const next = e.target.value;
    const nextKey = norm(next);
    setQ(next);
    if(nextKey !== qKey) setQKey(nextKey);
  };

  useEffect(() => {
    async function load(){
      try{
        setLoading(true);
        setError("");
        const data = await getBooks();
        setBooks(data);
      }catch(err){
        setError("Failed to load books from server.");
      }finally{
        setLoading(false);
      }
    }
    load();
  }, []);

  const applyFilters = async () => {
    try{
      setLoading(true);
      setError("");

      const params = {};
      if(genre !== "all") params.genre = genre;
      if(format !== "all") params.format = format;
      if(price !== "all") params.price = price;

      const data = await getBooks(params);
      setBooks(data);

    }catch(err){
      setError("Failed to apply filters.");
    }finally{
      setLoading(false);
    }
  };

  const filtered = useMemo(() => {
    const tokens = qKey ? qKey.split(" ") : [];

    return books.filter(b => {
      const hay = norm(`${b.title} ${b.author}`);
      const queryOk = tokens.length===0 || tokens.every(t => hay.includes(t));
      return queryOk;
    });
  }, [books, qKey]);

  return (
    <div className="container catalog">

      <div className="catalog__toolbar">
        <div className="catalog__filters">
          <Select label="Genre" options={genreOptions} value={genre}
            onChange={(e)=>setGenre(e.target.value)} />

          <Select label="Price" options={priceOptions} value={price}
            onChange={(e)=>setPrice(e.target.value)} />

          <Select label="Format" options={formatOptions} value={format}
            onChange={(e)=>setFormat(e.target.value)} />
        </div>

        <div className="catalog__searchApply">
          <SearchBox
            placeholder="Search by title or author…"
            value={q}
            onChange={onSearchChange}
          />
          <PrimaryButton className="ghost" onClick={applyFilters}>
            Apply
          </PrimaryButton>
        </div>
      </div>

      {loading && <Loader text="Loading books..." />}

      {!loading && error && (
        <p style={{color:"crimson", padding:"16px 0"}}>{error}</p>
      )}

      {!loading && !error && (
        <div className="catalog__grid">
          {filtered.map(b => <ItemCard key={b.id} book={b} />)}
        </div>
      )}
    </div>
  );
}
