const cartKey = (email) => "cart_${email}";

export const loadUserCart = (email) => {
  if (!email) return { items: [] };
  const raw = localStorage.getItem(cartKey(email));
  return raw ? JSON.parse(raw) : { items: [] };
};

export const saveUserCart = (email, cart) => {
  if (!email) return;
  localStorage.setItem(cartKey(email), JSON.stringify(cart));
};