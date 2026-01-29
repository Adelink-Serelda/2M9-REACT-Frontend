import React, { useCallback, useEffect, useState } from "react";

const roles = [
  "Utilisateur",
  "Administrateur",
  "Modérateur",
  "Comptable",
  "Directeur",
  "Secrétaire",
];

function Roles(props) {
  const [criteria, setCriteria] = useState("");
  const handleChange = useCallback((event) => {
    setCriteria(event.target.value);
  }, []);

  const [rolesFiltered, setRolesFiltered] = useState([]);

  useEffect(() => {
    setRolesFiltered(
      roles.filter((role) =>
        role.toLowerCase().includes(criteria.toLowerCase())
      )
    );
  }, [criteria]);

  return (
    <div>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Recherche"
        value={criteria}
        onChange={handleChange}
      />

      {rolesFiltered.length
        ? rolesFiltered.map((role, index) => <li key={index}>{role}</li>)
        : "Aucune correspondance à ce critère de recherche."}
    </div>
  );
}

export default Roles;
