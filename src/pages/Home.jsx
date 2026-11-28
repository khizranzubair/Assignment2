import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container-fluid px-4 py-5 text-start">
      <div className="p-5 bg-white border-0 rounded-3 shadow-sm">
        <h2 className="fw-bold mb-2">User & Product Directory</h2>
        <p className="text-muted mb-4">
          Browse users and products fetched from the DummyJSON API.
        </p>
        <div className="d-flex gap-2">
          <Link to="/users" className="btn btn-dark px-4">
            View Users
          </Link>
          <Link to="/products" className="btn btn-outline-dark px-4">
            View Products
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;