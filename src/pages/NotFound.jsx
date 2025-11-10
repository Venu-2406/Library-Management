import { Link, useRouteError, useLocation, useParams } from "react-router-dom";

function NotFound() {
  const errorDetails = useRouteError();
  const currentLocation = useLocation();
  const routeParams = useParams();

  let messageData = {
    text: "Sorry, this page is unavailable.",
    type: 0,
  };

  if (
    errorDetails.status === 404 &&
    currentLocation.pathname.includes("/books/") &&
    routeParams.category
  ) {
    messageData.text = `Oops! The category "${routeParams.category}" is not found in our collection 😄.`;
    messageData.type = 1;
  }

  if (
    errorDetails.status === 404 &&
    currentLocation.pathname.includes("/books/details/") &&
    routeParams.id
  ) {
    messageData.text =
      "We don't have a book with that ID, but feel free to add a new book to our library 😉.";
    messageData.type = 2;
  }

  return (
    <main className="error-page">
      <h1 className="error-code">{errorDetails.status || "404"}</h1>
      <p
        className="error-message"
        style={{ fontSize: messageData.type === 2 ? "26px" : "32px" }}
      >
        {messageData.text}
      </p>
      <nav className="error-actions">
        <Link to="/" className="btn-back-home" aria-label="Back to Home page">
          Back to Home
        </Link>
        {messageData.type === 2 && (
          <Link
            to="/add-book"
            className="btn-add-book"
            aria-label="Add a New Book"
          >
            Add Book
          </Link>
        )}
      </nav>
    </main>
  );
}

export default NotFound;
