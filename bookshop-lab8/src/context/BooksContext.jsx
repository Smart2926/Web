import { createContext, useContext, useMemo, useState } from "react";
import { initialBooks } from "../data/books";

const BooksContext = createContext(null);

export function BooksProvider({ children }){
  const [books, setBooks] = useState(initialBooks);
  const value = useMemo(() => ({ books, setBooks }), [books]);
  return <BooksContext.Provider value={value}>{children}</BooksContext.Provider>;
}

export function useBooks(){
  const ctx = useContext(BooksContext);
  if(!ctx) throw new Error("useBooks must be used within BooksProvider");
  return ctx;
}
