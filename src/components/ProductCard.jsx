function ProductCard({ product }) {
  return (
    <div className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden">
      <div className="bg-white p-3 text-center border-bottom">
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{ height: "180px", objectFit: "contain" }}
          className="img-fluid"
        />
      </div>
      <div className="card-body text-start d-flex flex-column p-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="badge bg-secondary text-capitalize">
            {product.category}
          </span>
          <span className="fw-bold text-success fs-5">${product.price}</span>
        </div>

        <h5 className="card-title fw-bold mb-2">{product.title}</h5>

        <p className="card-text small text-muted mb-3">
          {product.description}
        </p>

        <div className="mt-auto pt-2 border-top d-flex justify-content-between small text-muted">
          <span>
            <strong className="text-dark">Brand:</strong>{" "}
            {product.brand || "Generic"}
          </span>
          <span>
            <strong className="text-dark">Rating:</strong> ⭐ {product.rating}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;