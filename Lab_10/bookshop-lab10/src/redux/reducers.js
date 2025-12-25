import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  CLEAR_CART,
  SET_CART_STATE,
  INCREMENT_QTY,
  DECREMENT_QTY,
} from "./actions";

const initialState = { items: [] };

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CART_STATE:
      return action.payload ?? initialState;

    case ADD_TO_CART: {
      const exists = state.items.find(i => i.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.payload, qty: 1 }] };
    }

    case INCREMENT_QTY:
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload ? { ...i, qty: i.qty + 1 } : i
        ),
      };

    case DECREMENT_QTY:
      return {
        ...state,
        items: state.items
          .map(i =>
            i.id === action.payload ? { ...i, qty: i.qty - 1 } : i
          )
          .filter(i => i.qty > 0),
      };

    case REMOVE_FROM_CART:
      return { ...state, items: state.items.filter(i => i.id !== action.payload) };

    case CLEAR_CART:
      return initialState;

    default:
      return state;
  }
}