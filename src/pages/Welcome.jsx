import { useState } from "react";
import "./Welcome.css";

const dreams = [
  {
    id: 1,
    icon: "♢",
    title: "Meu Futuro Tranquilo",
    description: "Para garantir sua aposentadoria.",
  },
  {
    id: 2,
    icon: "↗",
    title: "Meu Dinheiro Crescendo",
    description: "Para fazer seu dinheiro render mais.",
  },
  {
    id: 3,
    icon: "♡",
    title: "Herança para Quem Você Ama",
    description: "Para proteger o futuro da sua família.",
  },
];

function Welcome({ onContinue }) {
  const [selectedDream, setSelectedDream] = useState(null);
  const [error, setError] = useState("");

  function handleContinue() {
    if (!selectedDream) {
      setError("Por favor, escolha seu maior sonho para continuar.");
      return;
    }

    setError("");
    onContinue(selectedDream);
  }

  return (
    <main className="welcome-container">
      <section className="welcome-content">
        <div className="brand">AJ1</div>

        <h1>Meu Futuro Yoke</h1>

        <p className="welcome-description">
          Olá! Para começar, conte pra gente: qual o seu maior sonho?
        </p>

        <div className="dream-list">
          {dreams.map((dream) => (
            <button
              key={dream.id}
              className={`dream-card ${
                selectedDream === dream.title ? "selected" : ""
              }`}
              onClick={() => {
                setSelectedDream(dream.title);
                setError("");
              }}
              type="button"
              aria-pressed={selectedDream === dream.title}
            >
              <span className="dream-icon" aria-hidden="true">
                {dream.icon}
              </span>

              <strong>{dream.title}</strong>

              <span className="dream-description">{dream.description}</span>
            </button>
          ))}
        </div>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <button
          className="continue-button"
          onClick={handleContinue}
          type="button"
        >
          Continuar
        </button>

        <div className="progress-indicator">
          <div className="progress-dots" aria-hidden="true">
            <span className="active"></span>
            <span></span>
            <span></span>
          </div>

          <small>Passo 1 de 3</small>
        </div>
      </section>
    </main>
  );
}

export default Welcome;