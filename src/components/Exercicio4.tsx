
import { useState, useEffect } from "react";

function Exercicio4() {
  const [nome, setNome] = useState("");

  useEffect(() => {
    if (nome.trim() === "") {
      document.title = "Prática de React Hooks";
    } else {
      document.title = `Olá, ${nome}!`;
    }

    return () => {
      document.title = "Prática de React Hooks";
    };
  }, [nome]);

  return (
    <section>
      <h2>4. Título da aba personalizado</h2>

      <input
        type="text"
        value={nome}
        onChange={evento =>
          setNome(evento.target.value)
        }
        placeholder="Digite seu nome..."
      />

      <p>Olá, {nome || "visitante"}!</p>
    </section>
  );
}

export default Exercicio4;
