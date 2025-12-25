import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import Catalog from "./pages/Catalog/Catalog";
import Item from "./pages/Item/Item";
import Cart from "./pages/Cart/Cart";
import { BooksProvider } from "./context/BooksContext";

export default function App(){
  return (
    <BrowserRouter>
      <Header />
      <BooksProvider>
        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/item/:id" element={<Item />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </main>
      </BooksProvider>
      <Footer />
    </BrowserRouter>
  );
}
