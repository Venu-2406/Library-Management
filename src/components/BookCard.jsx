import { Link } from "react-router-dom";

function BookCard({ book }) {
  const { id, title, author, cover_image, price, rating } = book;
  const fallbackImage =
    "https://dummyimage.com/200x300/cccccc/000000&text=Cover+Not+Found";

  // Avoid infinite error loop by resetting onError before setting fallback
  const handleImageError = (event) => {
    event.target.onerror = null;
    event.target.src = fallbackImage;
  };

  return (
    <article className="book-card">
      <img
        className="cover-img"
        src={cover_image || fallbackImage}
        alt={`Cover of ${title}`}
        onError={handleImageError}
      />
      <section className="details">
        <header className="heading">
          <h3 className="book-title">{title}</h3>
          <p className="book-author">Author: {author}</p>
        </header>
        <div className="pricing-rating">
          <p className="price-amount">₹{price.toFixed(2)}</p>
          <div className="rating-display">
            <img
              src="https://img.icons8.com/?size=100&id=qdQpy48X3Rjv&format=png&color=000000"
              alt="Star rating"
            />
            <span>{rating ? rating.toFixed(1) : "4.5"}</span>
          </div>
        </div>
        <Link to={`/books/details/${id}`} className="details-link">
          <button type="button">View Details</button>
        </Link>
      </section>
    </article>
  );
}

export default BookCard;
