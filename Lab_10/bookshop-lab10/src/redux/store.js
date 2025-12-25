import { createStore } from "redux";
import cartReducer from "./reducers";
import { getAuthUser } from "../utils/auth";
import { saveUserCart } from "../utils/cartStorage";

const getCartKey = () => {
  const user = getAuthUser();
  return user ? "cart_${user}" : null;
};

function loadState() {
  try {
    const key = getCartKey();
    if (!key) return undefined;

    const serialized = localStorage.getItem(key);
    if (!serialized) return undefined;

    return JSON.parse(serialized);
  } catch (e) {
    console.warn("Cannot load cart:", e);
    return undefined;
  }
}

function saveState(state) {
  try {
    const key = getCartKey();
    if (!key) return;

    localStorage.setItem(key, JSON.stringify(state));
  } catch (e) {
    console.warn("Cannot save cart:", e);
  }
}

const persistedState = loadState();

const devtools =
  typeof window !== "undefined" &&
  window.REDUX_DEVTOOLS_EXTENSION &&
  window.REDUX_DEVTOOLS_EXTENSION();

export const store = createStore(
  cartReducer,
  persistedState,
  devtools
);

// зберігаємо кошик ПІСЛЯ КОЖНОЇ ЗМІНИ
store.subscribe(() => {
  const email = getAuthUser();
  if (!email) return;
  saveUserCart(email, store.getState());
});