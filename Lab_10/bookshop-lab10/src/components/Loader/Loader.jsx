import "./Loader.css";

export default function Loader({ text="Loading..." }) {
  return (
    <div className="loaderWrap">
      <div className="loader" />
      <p>{text}</p>
    </div>
  );
}
