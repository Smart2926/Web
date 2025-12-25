import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

import ProtectedRoute from "./components/ProtectedRoute";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home/Home";
import Item from "./pages/Item/Item";
import Catalog from "./pages/Catalog/Catalog";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Cart/Checkout/Checkout";
import Success from "./pages/Cart/Success/Success";

import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

import { getAuthUser } from "./utils/auth";
import { loadUserCart } from "./utils/cartStorage";
import { setCartState } from "./redux/actions";

function App() {
  const location = useLocation();
  const dispatch = useDispatch();

  // ❗️ Pages without Header/Footer
  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/register";

  // 🔑 Restore cart after page reload (F5)
  useEffect(() => {
    const email = getAuthUser();
    if (email) {
      dispatch(setCartState(loadUserCart(email)));
    }
  }, [dispatch]);

  return (
    <>
      {/* Header only for protected pages */}
      {!hideLayout && <Header />}

      <Routes>
        {/* PUBLIC */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PROTECTED */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/catalog"
          element={
            <ProtectedRoute>
              <Catalog />
            </ProtectedRoute>
          }
        />

        <Route
          path="/item/:id"
          element={
            <ProtectedRoute>
              <Item />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/success"
          element={
            <ProtectedRoute>
              <Success />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Footer only for protected pages */}
      {!hideLayout && <Footer />}
    </>
  );
}

export default App;