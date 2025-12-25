import "./Cart.css";
import { useSelector, useDispatch } from "react-redux";
import {
  incrementQty,
  decrementQty,
  removeFromCart,
} from "../../redux/actions";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";
import { Link } from "react-router-dom";

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.items);

  const total = items.reduce((sum, it) => sum + it.price * it.qty, 0);

  if (items.length === 0) {
    return (
      <div className="container cart">
        <h1 className="cart__title">Shopping Cart</h1>
        <p className="cart__empty">Your cart is empty.</p>

        <div className="cart__actions">
          <Link to="/catalog">
            <PrimaryButton className="ghost">Back to Catalog</PrimaryButton>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart">
      <h1 className="cart__title">Shopping Cart</h1>

      <div className="cart__list">
        {items.map((it) => (
          <div className="cartRow" key={`${it.id}-${it.format}`}>
            <div className="cartRow__img">
              <img src={it.image} alt={it.title} />
            </div>

            <div className="cartRow__info">
              <div className="cartRow__name">{it.title}</div>
              <div className="cartRow__meta">
                by {it.author} · {it.format}
              </div>
            </div>

            <div className="cartRow__qty">
              <button
                className="qtyBtn"
                onClick={() => dispatch(decrementQty(it.id, it.format))}
                aria-label="decrease"
              >
                –
              </button>

              <span className="qtyNum">{it.qty}</span>

              <button
                className="qtyBtn"
                onClick={() => dispatch(incrementQty(it.id, it.format))}
                aria-label="increase"
              >
                +
              </button>
            </div>

            <div className="cartRow__price">
              ${Number(it.price * it.qty).toFixed(2)}
            </div>

            <button
              className="removeBtn"
              onClick={() => dispatch(removeFromCart(it.id, it.format))}
              title="Remove item"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="cart__total">
        <div className="cart__totalLabel">Total amount:</div>
        <div className="cart__totalValue">${total.toFixed(2)}</div>
      </div>

      <div className="cart__actions">
       <Link to="/catalog">
        <PrimaryButton className="ghost">Back to Catalog</PrimaryButton>
       </Link>

       <Link to="/checkout">
        <PrimaryButton>Continue</PrimaryButton>
       </Link>
      </div>
    </div>
  );
}
