import { Link } from "react-router-dom";
import "./PrimaryButton.css";

export default function PrimaryButton({ children, to, onClick, className="" }){
  if (to) return <Link to={to} className={`btn ${className}`}>{children}</Link>;
  return <button className={`btn ${className}`} onClick={onClick}>{children}</button>;
}
