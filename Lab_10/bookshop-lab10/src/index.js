import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";

import { store } from "./redux/store";
import App from "./App";

// якщо у тебе є BooksProvider — ОБОВʼЯЗКОВО підключи
import { BooksProvider } from "./context/BooksContext";

import "./styles/globals.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <BooksProvider>
          <App />
        </BooksProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);