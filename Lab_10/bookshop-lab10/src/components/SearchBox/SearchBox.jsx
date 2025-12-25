import "./SearchBox.css";
export default function SearchBox({ placeholder="Search…", value="", onChange }){
  return (
    <div className="searchbox">
      <input type="search" placeholder={placeholder} value={value} onChange={onChange} />
      <span className="searchbox__icon">🔍</span>
    </div>
  );
}
