import React from "react";
import BookCard from "./BookCard";
import "./BookList.css";

function BookList({ books }) {
  return (
    <div className="book-list">
      {books.map((book, idx) => (
        <BookCard key={`${book.key}-${idx}`} book={book} />
      ))}
    </div>
  );
}

export default React.memo(BookList);
