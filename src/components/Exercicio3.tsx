
import { useState, type FormEvent } from "react";

interface Tarefa {
  id: string;
  nome: string;
  concluida: boolean;
}

function Exercicio3() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [novaTarefa, setNovaTarefa] = useState("");

  function adicionarTarefa(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const nome = novaTarefa.trim();

    if (nome === "") {
      return;
    }

    const tarefa: Tarefa = {
      id: crypto.randomUUID(),
      nome: nome,
      concluida: false
    };

    setTarefas(anterior => [...anterior, tarefa]);
    setNovaTarefa("");
  }

  function concluirTarefa(id: string) {
    setTarefas(anterior =>
      anterior.map(tarefa =>
        tarefa.id === id
          ? { ...tarefa, concluida: !tarefa.concluida }
          : tarefa
      )
    );
  }

  function removerTarefa(id: string) {
    setTarefas(anterior =>
      anterior.filter(tarefa => tarefa.id !== id)
    );
  }

  const pendentes = tarefas.filter(
    tarefa => !tarefa.concluida
  ).length;

  return (
    <section
      style={{
        textAlign: "center",
        padding: "20px"
      }}
    >
      <h2>3. Lista de tarefas interativa</h2>

      <form
        onSubmit={adicionarTarefa}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
          flexWrap: "wrap"
        }}
      >
        <input
          type="text"
          value={novaTarefa}
          onChange={evento =>
            setNovaTarefa(evento.target.value)
          }
          placeholder="Digite uma atividade..."
        />

        <button type="submit">
          Adicionar
        </button>
      </form>

      <p>Tarefas pendentes: {pendentes}</p>

      <ul
        style={{
          padding: 0,
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px"
        }}
      >
        {tarefas.map(tarefa => (
          <li
            key={tarefa.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              width: "100%"
            }}
          >
            <input
              type="checkbox"
              checked={tarefa.concluida}
              onChange={() => concluirTarefa(tarefa.id)}
            />

            <span
              style={{
                textDecoration: tarefa.concluida
                  ? "line-through"
                  : "none"
              }}
            >
              {tarefa.nome}
            </span>

            <button
              type="button"
              onClick={() => removerTarefa(tarefa.id)}
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Exercicio3;
