import React from "react";
import propTypes from "prop-types";

function SimLogin({ setUser }) {
  return (
    <div>
      {/* Du coup on change les méthode individuelles SetUserFabien et SetUserSerena qu'on avait avant */}
      <button
        onClick={() => setUser("Fabien")}
        className="btn btn-primary me-1"
      >
        Fabien
      </button>
      <button onClick={() => setUser("Serena")} className="btn btn-primary">
        Serena
      </button>
    </div>
  );
}

SimLogin.propTypes = {
  setUser: propTypes.func.isRequired,
};

export default SimLogin;
