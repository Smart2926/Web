import "./Success.css";
import { Link } from "react-router-dom";
import PrimaryButton from "../../../components/PrimaryButton/PrimaryButton";

export default function Success() {
  return (
    <section className="success">
      <div className="container">
        <div className="success__icon">✔️</div>
        <h1 className="success__title">Success!</h1>
        <p className="success__text">
          Your order was sent to processing!
          <br />
          Check your email box for further information.
        </p>

        <Link to="/catalog">
          <PrimaryButton>Go back to Catalog</PrimaryButton>
        </Link>
      </div>
    </section>
  );
}