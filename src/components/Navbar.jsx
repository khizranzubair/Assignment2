import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark px-4 py-3 shadow-sm"
      style={{ backgroundColor: "#5c162e" }}
    >
      <Link className="navbar-brand fw-bold" to="/">
        DirectoryApp
      </Link>
      <div className="navbar-nav ms-auto gap-3">
        <Link className="nav-link" to="/">
          Home
        </Link>
        <Link className="nav-link" to="/users">
          Users
        </Link>
        <Link className="nav-link" to="/products">
          Products
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;