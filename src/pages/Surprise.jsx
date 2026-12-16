
import "./Surprise.css";

function Surprise({ data, onRestart }) {
  return (
    <main className="surprise-container">
      <section className="surprise-content">
        <div className="surprise-icon">🎉</div>

        <h1>Parabéns!</h1>

        <p className="surprise-subtitle">
          Você deu o primeiro passo para realizar seus sonhos.
        </p>

        <div className="surprise-dream">
          {data.dream}
        </div>

        <p>
          Continue planejando e construindo um futuro melhor.
          O seu futuro começa com as escolhas de hoje!
        </p>

        <button
          type="button"
          className="surprise-button"
          onClick={onRestart}
        >
          Começar novamente
        </button>
      </section>
    </main>
  );
}

export default Surprise;
