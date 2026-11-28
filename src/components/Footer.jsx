import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      className="text-light pt-4 pb-3 mt-auto"
      style={{ backgroundColor: "#5c162e", borderTop: "1px solid #802443" }}
    >
      <div className="container-fluid px-4 text-start">
        <div className="row g-3">
          <div className="col-md-6">
            <h6 className="fw-bold mb-2">Pages</h6>
            <ul className="list-unstyled small d-flex flex-column gap-1 mb-0">
              <li>
                <Link to="/" className="text-light text-decoration-none">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/users" className="text-light text-decoration-none">
                  Users
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-light text-decoration-none">
                  Products
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-md-6">
            <h6 className="fw-bold mb-2">API Source</h6>
            <p className="small mb-0">DummyJSON Users & Products API</p>
          </div>
        </div>
        <hr style={{ borderColor: "#802443" }} className="my-3" />
        <p className="text-center small mb-0">User & Product Directory App</p>
      </div>
    </footer>
  );
}

export default Footer;