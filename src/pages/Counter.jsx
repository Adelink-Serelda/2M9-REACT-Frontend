import React, { useCallback, useState } from "react";

function Counter(props) {
  let [number, setNumber] = useState(0);
  const [historique, setHistorique] = useState([]);

  let pairImpair = "";
  if (number % 2 === 0) {
    pairImpair = "pair";
  } else {
    pairImpair = "impair";
  }
  /* Chapitre 8
  Mais on peut aussi utiliser une ternaire directement dans les accolade js à l'affichage
  {number % 2 ? "impair" : "pair"} > car 0 vaut false et 1 (ou autre) true
  */

  const histoCounter = useCallback(
    (newCount) => {
      setHistorique([...historique, number]);
      setNumber(newCount);
    },
    [number, historique]
  );

  return (
    <div>
      <div>Home</div>
      <div>
        <span>
          {number} : Le compteur est {pairImpair}
        </span>
      </div>
      <div>
        {/* 9 : Ici on a changé la fonction setNumber avec la nouvelle fonction histoCounter
        pour incorporer la fonctionnalité de liste*/}
        <button
          onClick={() => histoCounter(--number)}
          className="btn btn-danger me-1"
        >
          -
        </button>
        <button
          onClick={() => histoCounter(++number)}
          className="btn btn-success"
        >
          +
        </button>
        <br />
        {historique.map((histo, index) => (
          <div key={index}>
            Valeur {index} : {histo}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Counter;
