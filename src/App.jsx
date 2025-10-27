import React, { useState, useCallback } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import Loader from "./components/Loader";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  const fetchBooks = useCallback(async (searchTerm) => {
    const trimmedTerm = searchTerm.trim();
    setQuery(trimmedTerm);

    if (!trimmedTerm) {
      setBooks([]);
      setError("Please enter a book title.");
      return;
    }

    setLoading(true);
    setError("");
    setBooks([]);

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(trimmedTerm)}`
      );

      if (!response.ok) throw new Error("Failed to fetch books. Try again later.");

      const data = await response.json();

      if (!data.docs || data.docs.length === 0) {
        setError(`No books found for “${trimmedTerm}”.`);
        return;
      }

      setBooks(data.docs.slice(0, 20));
    } catch (err) {
      setError(err.message || "Something went wrong while fetching books.");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="app-container">
      <h1 className="title">📚 Book Finder</h1>
      <SearchBar onSearch={fetchBooks} />
      {loading && <Loader />}
      {error && <p className="error-msg">{error}</p>}
      {!loading && !error && books.length > 0 && <BookList books={books} />}
      {!loading && !error && books.length === 0 && !query && (
        <p className="hint-text">Start by typing a book title above 👆</p>
      )}
    </div>
  );
}

export default App;
