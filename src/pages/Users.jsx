import { useEffect, useState } from "react";
import { getUsers } from "../services/userService";
import UserCard from "../components/UserCard";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getUsers()
      .then((data) => {
        setUsers(data);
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
        <h3 className="fw-bold mb-0">Users Directory</h3>
        <span className="badge bg-dark">{users.length} Users</span>
      </div>

      {loading && <p>Loading users...</p>}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="row g-4">
          {users.map((item) => (
            <div className="col-md-6 col-lg-4" key={item.id}>
              <UserCard user={item} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Users;