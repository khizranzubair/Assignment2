import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container-fluid px-4 py-4 text-start">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">Products Catalog</h3>
        <span className="badge bg-dark">{products.length} Products</span>
      </div>

      {loading && <p>Loading products...</p>}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="row g-4">
          {products.map((item) => (
            <div className="col-md-6 col-lg-4" key={item.id}>
              <ProductCard product={item} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;