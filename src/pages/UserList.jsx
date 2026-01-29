import React, { useCallback, useEffect, useState } from "react";
import UserProfile from "../components/UserProfile";

function UserList(props) {
  const [users, setUsers] = useState([
    "Fabien",
    "Serena",
    "Adeline",
    "Nadine",
    "Fred",
    "Sylvie",
  ]);
  const [criteria, setCriteria] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);

  const handleSearch = useCallback((event) => {
    setCriteria(event.target.value);
  }, []);

  useEffect(() => {
    setFilteredUsers(
      users.filter((user) =>
        user.toLowerCase().includes(criteria.toLowerCase())
      )
    );
  }, [criteria, users]);

  const [newUser, setNewUser] = useState(null);
  const handleNewUser = useCallback(
    (event) => setNewUser(event.target.value),
    []
  );
  const handleCreateUser = useCallback(
    () => setUsers([...users, newUser]),
    [users, newUser]
  );

  return (
    <div>
      <h1>Liste des utilisateurs</h1>
      <div className="container">
        <div className="row align-items-baseline">
          <div className="col-sm-12 col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Recherche"
              onChange={handleSearch}
            />
          </div>
          <div className="d-flex justify-content-center align-items-baseline col-sm-12 col-md-6">
            <input
              type="text"
              className="form-control mt-3 ms-md-3"
              placeholder="Nouvel utilisateur"
              onChange={handleNewUser}
            />
            <button
              type="submit"
              onClick={handleCreateUser}
              className="btn btn-primary m-1"
            >
              Créer
            </button>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row">
          {filteredUsers.map((user, index) => (
            <div key={index} className="col-lg-3 col-md-4 col-xs-6 mt-3">
              <UserProfile user={user} />
            </div>
          ))}
          <div className="col-lg-3 col-md-4 col-xs-6 mt-3 d-flex justify-content-center align-items-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserList;
