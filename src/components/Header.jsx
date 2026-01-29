import React from "react";
import PropTypes from "prop-types";
import logo from "../logo.svg";
import { Link } from "react-router-dom";

function Header(props) {
  /* Chapitre 10 : On déplace ce bout de code dans App
  const [user, setUser] = useState(""); */

  /*  useEffect(() => {
    setTimeout(() => setUser("Adeline"), 1000);
  }, []); */

  //Add chapitre 7
  /* Consitionnelle pour montrer le user en paramètre de la lambda
  const setUserFabien = useCallback(() => {
    if (user === "Adeline") {
      setUser("Fabien");
    }
  }, [user]); 
  Chapitre 8 > on repasse sur une fonction classique sans condition*/

  /* Chapitre 10 : On déplace ce bout de code dans App 
  const setUserFabien = useCallback(() => {
    setUser("Fabien");
  }, []);

  const setUserSerena = useCallback(() => {
    setUser("Serena");
  }, []); */

  //Avec Ternaire
  /* const login = user ? (
    <span>Bienvenue {user} !</span>
  ) : (
    <span>Connectez-vous</span>
  ); */

  // Avec if (Mais même bout de code)
  let login = "";
  if (props.user) {
    login = <span>Bienvenue {props.user} !</span>;
  } else {
    login = <Link to="/login">Connectez-vous</Link>;
  }

  return (
    <div>
      <nav className="navbar navbar-dark bg-dark navbar-expand-md">
        <div className="container-fluid">
          <Link to="/" className="navbar-brand" href="#">
            <img
              src={logo}
              alt="Logo"
              width="30"
              height="24"
              className="d-inline-block align-text-top mt-1"
            />
            MOOC React
          </Link>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Users
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/counter" className="nav-link">
                Compteur
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/roles" className="nav-link">
                Rôles
              </Link>
            </li>
          </ul>
          {/* <div className="navbar-text">Bienvenue {user} !</div> 
          Chapitre 8 >*/}
          <div className="navbar-text">{login}</div>
        </div>
      </nav>
      <div>
        {/* Chapitre 5 ----
        <button onClick={() => setUser("Fabien")}>Fabien</button>
        <button onClick={() => setUser("Serena")}>Serena</button> 
        Chapitre 7 -----*/}
        {/* Chapitre 10 : On bascule ce bout de code dans App
        <button onClick={setUserFabien}>Fabien</button>
        <button onClick={setUserSerena}>Serena</button> */}
      </div>
    </div>
  );
}
Header.propTypes = {
  user: PropTypes.string,
};
export default Header;
