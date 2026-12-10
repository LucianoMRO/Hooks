
import { useState } from "react";

function Exercicio1() {
  const [contagem, setContagem] = useState(0);

  function aumentar() {
    setContagem(anterior => anterior + 1);
  }

  function diminuir() {
    if (contagem > 0) {
      setContagem(anterior => anterior - 1);
    }
  }

  function zerar() {
    setContagem(0);
  }

  return (
    <section>
      <h2>1. Contador com limite</h2>

      <h1>{contagem}</h1>

      <button onClick={aumentar}>+1</button>

      <button
        onClick={diminuir}
        disabled={contagem === 0}
      >
        -1
      </button>

      <button onClick={zerar}>Zerar</button>
    </section>
  );
}

export default Exercicio1;
