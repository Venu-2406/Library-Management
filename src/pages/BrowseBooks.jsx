import { useState } from "react";
import BookCard from "../components/BookCard";
import { books as mockBooks } from "../utils/mockData";
import "../utils/style.css";
import { useParams, useNavigate } from "react-router-dom";
import SearchFilter from "../components/SearchFilter";
import { useSelector } from "react-redux";

function BrowseBooks() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [query, setQuery] = useState("");
  const { category: routeCategory } = useParams();
  const navigate = useNavigate();
  const reduxBooks = useSelector((state) => state.addBook.books) || [];
  const completeBookList = [...mockBooks, ...reduxBooks];
  const uniqueCategories = [
    ...new Set(completeBookList.map((b) => b.category)),
  ];

  // Throw 404 if category not found
  if (
    routeCategory &&
    !uniqueCategories
      .map((cat) => cat.toLowerCase())
      .includes(routeCategory.toLowerCase())
  ) {
    throw new Response("Not Found", { status: 404 });
  }

  // Active category for filtering
  const activeCategory = selectedCategory || routeCategory;

  // Filtered books for display
  const displayedBooks = completeBookList
    .filter((book) =>
      activeCategory
        ? book.category.toLowerCase() === activeCategory.toLowerCase()
        : true
    )
    .filter((book) =>
      query
        ? book.title.toLowerCase().includes(query.toLowerCase()) ||
          book.author.toLowerCase().includes(query.toLowerCase()) ||
          book.category.toLowerCase().includes(query.toLowerCase())
        : true
    );

  // Header display formatting
  const headerCategory = activeCategory
    ? activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)
    : "All Books";

  return (
    <section className="books-browser">
      <h1>{headerCategory}</h1>
      <SearchFilter
        categories={uniqueCategories}
        category={routeCategory}
        categorySelected={selectedCategory}
        setCategorySelected={setSelectedCategory}
        searchTerm={query}
        setSearchTerm={setQuery}
        navigate={navigate}
      />
      <div className="book-list">
        {displayedBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}

export default BrowseBooks;
