import { Link, useParams } from "react-router-dom";
import { books as mockBooks } from "../utils/mockData";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretDown, faCaretLeft } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function BookDetails() {
  const [showOverview, setShowOverview] = useState(false);
  const [googleSummary, setGoogleSummary] = useState("");
  const [isSummaryLoaded, setIsSummaryLoaded] = useState(false);
  const { id } = useParams();
  const reduxBooks = useSelector((state) => state.addBook.books) || [];
  const combinedBooks = [...mockBooks, ...reduxBooks];

  // Find selected book by id (case-insensitive)
  const selectedBook = combinedBooks.find(
    (book) => book.id.toLowerCase() === id.toLowerCase()
  );

  // Throw 404 if book id not found
  if (id && !selectedBook) {
    throw new Response("Not Found", { status: 404 });
  }

  // Update document title on selectedBook change
  useEffect(() => {
    if (selectedBook) {
      document.title = `${selectedBook.title} | Online Library`;
    }
    return () => {
      document.title = "Online Library";
    };
  }, [selectedBook]);

  // Fetch external summary from Google Books API using ISBN
  useEffect(() => {
    if (!selectedBook) return;

    fetch(
      `https://www.googleapis.com/books/v1/volumes?q=isbn:${selectedBook.isbn}`
    )
      .then((res) => res.json())
      .then((data) => {
        const fetchedSummary = data?.items?.[0]?.volumeInfo?.description;
        if (fetchedSummary) {
          setGoogleSummary(fetchedSummary);
          setIsSummaryLoaded(true);
        } else {
          setIsSummaryLoaded(false);
        }
      })
      .catch((error) => {
        console.error("Error fetching summary:", error);
        setIsSummaryLoaded(false);
      });
  }, [selectedBook]);

  return (
    <>
      <Link to="/books" className="back-link">
        <FontAwesomeIcon icon={faCaretLeft} />
        <span>Back to Browse</span>
      </Link>

      {selectedBook && (
        <article className="book-detail-container">
          <div className="cover-wrapper">
            <img
              src={selectedBook.cover_image}
              alt={`${selectedBook.title} cover`}
              className="cover-image"
            />
          </div>
          <section className="book-details-info">
            <h1>{selectedBook.title}</h1>
            <small>By: {selectedBook.author}</small>
            <div className="rating-section">
              <img
                src="https://img.icons8.com/?size=100&id=qdQpy48X3Rjv&format=png&color=000000"
                alt="star icon"
              />
              <span>{selectedBook.rating}</span>
            </div>
            <p className="price-tag">
              <strong>Price: </strong>₹{selectedBook.price.toFixed(2)}
            </p>
            <p className="category">
              <strong>Genre: </strong>
              {selectedBook.category}
            </p>

            <div className="meta-info">
              <p>
                <strong>Pages:</strong> {selectedBook.pages || 328}
              </p>
              <p>
                <strong>Language:</strong> {selectedBook.language || "English"}
              </p>
              <p>
                <strong>Published:</strong> {selectedBook.published || "2020"}
              </p>
              <p>
                <strong>ISBN:</strong>{" "}
                {selectedBook.isbn || "978-3-16-148410-0"}
              </p>
            </div>

            <p className="description-text">{selectedBook.description}</p>

            <div className="overview-section">
              <button
                className="toggle-overview"
                onClick={() => setShowOverview((prev) => !prev)}
                disabled={!isSummaryLoaded}
                aria-expanded={showOverview}
                aria-controls="overview-text"
              >
                <span>
                  {isSummaryLoaded
                    ? (showOverview ? "Hide" : "Show") + " Overview"
                    : "Overview Unavailable"}
                </span>
                <FontAwesomeIcon
                  icon={faCaretDown}
                  size="lg"
                  rotation={showOverview ? 180 : 0}
                />
              </button>
              {showOverview && (
                <p id="overview-text" className="overview-text">
                  {googleSummary}
                </p>
              )}
            </div>
          </section>
        </article>
      )}
    </>
  );
}

export default BookDetails;
