
import { useState, useEffect } from "react";

function Exercicio5() {
  const [segundos, setSegundos] = useState(0);
  const [ativo, setAtivo] = useState(false);

  useEffect(() => {
    if (!ativo) {
      return;
    }

    const intervalo = setInterval(() => {
      setSegundos(anterior => anterior + 1);
    }, 1000);

    return () => {
      clearInterval(intervalo);
    };
  }, [ativo]);

  function iniciar() {
    setAtivo(true);
  }

  function pausar() {
    setAtivo(false);
  }

  function zerar() {
    setAtivo(false);
    setSegundos(0);
  }

  return (
    <section>
      <h2>5. Cronômetro com pausa</h2>

      <h1>{segundos} segundos</h1>

      <button onClick={iniciar} disabled={ativo}>
        Iniciar
      </button>

      <button onClick={pausar} disabled={!ativo}>
        Pausar
      </button>

      <button onClick={zerar}>
        Zerar
      </button>
    </section>
  );
}

export default Exercicio5;
