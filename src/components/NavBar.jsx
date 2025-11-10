import { Link } from "react-router-dom";
import "../utils/style.css";

function NavBar() {
  return (
    <header className="nav-container" id="main-navbar">
      <div className="brand-section">
        <Link to="/" className="site-name">
          OPEN LIBRARY
        </Link>
      </div>
      <nav>
        <ul className="navigation-menu">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/books">Browse Books</Link>
          </li>
          <li>
            <Link to="/add-book">Add Book</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default NavBar;
