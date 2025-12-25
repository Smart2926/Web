export const ADD_TO_CART = "ADD_TO_CART";
export const REMOVE_FROM_CART = "REMOVE_FROM_CART";
export const CLEAR_CART = "CLEAR_CART";
export const SET_CART_STATE = "SET_CART_STATE";
export const INCREMENT_QTY = "INCREMENT_QTY";
export const DECREMENT_QTY = "DECREMENT_QTY";

export const addToCart = (item) => ({ type: ADD_TO_CART, payload: item });
export const removeFromCart = (id) => ({ type: REMOVE_FROM_CART, payload: id });
export const clearCart = () => ({ type: CLEAR_CART });
export const setCartState = (state) => ({ type: SET_CART_STATE, payload: state });
export const incrementQty = (id) => ({ type: INCREMENT_QTY, payload: id });
export const decrementQty = (id) => ({ type: DECREMENT_QTY, payload: id });