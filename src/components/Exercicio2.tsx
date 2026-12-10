
import { useState } from "react";

function Exercicio2() {
  const [mensagem, setMensagem] = useState("");

  function limpar() {
    setMensagem("");
  }

  return (
    <section>
      <h2>2. Campo de mensagem</h2>

      <textarea
        value={mensagem}
        onChange={(evento) =>
          setMensagem(evento.target.value)
        }
        maxLength={80}
        placeholder="Digite sua mensagem..."
      />

      <p>{mensagem.length}/80</p>

      {mensagem.length === 80 && (
        <p>Limite atingido</p>
      )}

      <button onClick={limpar}>Limpar</button>
    </section>
  );
}

export default Exercicio2;
