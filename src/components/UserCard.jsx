function UserCard({ user }) {
  return (
    <div className="card h-100 border-0 shadow-sm rounded-3">
      <div className="card-body text-start p-4">
        <div className="d-flex align-items-center gap-3 mb-3">
          <img
            src={user.image}
            alt={user.firstName}
            className="rounded-circle border bg-light"
            width="60"
            height="60"
          />
          <div>
            <h5 className="card-title fw-bold mb-1">
              {user.firstName} {user.lastName}
            </h5>
            <span className="badge bg-dark text-capitalize">{user.role}</span>
          </div>
        </div>

        <hr className="my-2 text-muted" />

        <p className="card-text mb-1 small text-muted">
          <strong className="text-dark">Email:</strong> {user.email}
        </p>
        <p className="card-text mb-1 small text-muted">
          <strong className="text-dark">Phone:</strong> {user.phone}
        </p>
        <p className="card-text mb-1 small text-muted">
          <strong className="text-dark">Age / Gender:</strong> {user.age} yrs •{" "}
          <span className="text-capitalize">{user.gender}</span>
        </p>
        <p className="card-text mb-1 small text-muted">
          <strong className="text-dark">University:</strong> {user.university}
        </p>
        <p className="card-text mb-0 small text-muted">
          <strong className="text-dark">City:</strong> {user.address?.city}
        </p>
      </div>
    </div>
  );
}

export default UserCard;