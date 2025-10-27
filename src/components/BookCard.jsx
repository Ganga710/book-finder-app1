import React from "react";
import "./BookCard.css";

function BookCard({ book }) {
  const coverImg = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "https://via.placeholder.com/150x220?text=No+Cover";

  return (
    <div className="book-card">
      <img src={coverImg} alt={book.title} loading="lazy" />
      <h3>{book.title}</h3>
      <p>
        <strong>Author:</strong>{" "}
        {book.author_name ? book.author_name[0] : "Unknown"}
      </p>
      <p>
        <strong>Year:</strong> {book.first_publish_year || "N/A"}
      </p>
    </div>
  );
}

export default React.memo(BookCard);
