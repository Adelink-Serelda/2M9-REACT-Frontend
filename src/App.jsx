import React, { useState } from "react";
import Header from "./components/Header";
import UserList from "./pages/UserList";
import Counter from "./pages/Counter";
import SimLogin from "./pages/SimLogin";
import { Route, Routes } from "react-router-dom";
import Roles from "./pages/Roles";

function App() {
  const [user, setUser] = useState("");

  /* Chapitre 12, on laisse tomber les méthode individuelles pour passer setuUser en props
  const setUserFabien = useCallback(() => {
    setUser("Fabien");
  }, []);
  const setUserSerena = useCallback(() => {
    setUser("Serena");
  }, []); */

  return (
    <div>
      <Header user={user} />
      <div className="p-3">
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/login" element={<SimLogin setUser={setUser} />} />
          <Route path="/roles" element={<Roles />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
