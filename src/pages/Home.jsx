import { Link } from "react-router-dom";
import { books as mockBooks } from "../utils/mockData";
import BookCard from "../components/BookCard";
import { useSelector } from "react-redux";

function Home() {
  const reduxBooks = useSelector((state) => state.addBook.books) || [];
  const combinedBooks = [...mockBooks, ...reduxBooks];
  const uniqueCategories = [
    ...new Set(combinedBooks.map((book) => book.category)),
  ];

  const topRatedBooks = combinedBooks
    .slice()
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <main className="library-home">
      <section className="welcome-section">
        <h1>Your Gateway to Infinite Books</h1>
        <p>
          Read anywhere, learn everywhere—ignite your imagination with every
          page you turn.
        </p>
      </section>

      <section className="browse-categories">
        <h2>Browse by Categories</h2>
        <div className="categories-grid">
          {uniqueCategories.map((category, idx) => (
            <Link
              key={idx}
              to={`/books/${category.toLowerCase()}`}
              className="category-link"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="popular-books">
        <h2>Popular Picks</h2>
        <div className="popular-books-grid">
          {topRatedBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
