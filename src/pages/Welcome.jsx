import { useState } from "react";
import "./Welcome.css";

const dreams = [
  {
    id: "retirement",
    icon: "🌅",
    title: "Aposentadoria tranquila",
    description: "Viver com conforto e segurança no futuro.",
  },
  {
    id: "wealth",
    icon: "📈",
    title: "Fazer meu dinheiro crescer",
    description: "Construir patrimônio com consistência.",
  },
  {
    id: "family",
    icon: "💚",
    title: "Proteger minha família",
    description: "Deixar um legado para quem você ama.",
  },
  {
    id: "travel",
    icon: "✈️",
    title: "Viajar pelo mundo",
    description: "Realizar experiências inesquecíveis.",
  },
  {
    id: "home",
    icon: "🏡",
    title: "Conquistar meu imóvel",
    description: "Ter um lar do seu jeito.",
  },
  {
    id: "freedom",
    icon: "🕊️",
    title: "Liberdade financeira",
    description: "Ter mais escolhas no dia a dia.",
  },
];

function Welcome({ onContinue, selectedDream }) {
  const [selected, setSelected] = useState(selectedDream || "");
  const [error, setError] = useState("");

  function handleContinue() {
    if (!selected) {
      setError("Escolha um sonho para continuar.");
      return;
    }
    onContinue(selected);
  }

  return (
    <main className="page-shell">
      <section className="page-card welcome-card">
        <div className="welcome-brand">
          <span className="welcome-brand-mark">Y</span>
          <span className="welcome-brand-name">Jornada Yoke</span>
        </div>

        <p className="welcome-eyebrow">Planejamento financeiro pessoal</p>
        <h1 className="page-title welcome-title">Qual é o seu maior sonho?</h1>
        <p className="page-subtitle welcome-subtitle">
          Escolha o objetivo que mais combina com você. Vamos criar um plano simples para tirar esse sonho do papel.
        </p>

        <div className="dream-grid">
          {dreams.map((dream) => {
            const isSelected = selected === dream.title;
            return (
              <button
                key={dream.id}
                type="button"
                className={`dream-card ${isSelected ? "selected" : ""}`}
                onClick={() => {
                  setSelected(dream.title);
                  setError("");
                }}
                aria-pressed={isSelected}
              >
                <span className="dream-icon" aria-hidden="true">
                  {dream.icon}
                </span>
                <span className="dream-text">
                  <strong className="dream-title">{dream.title}</strong>
                  <span className="dream-description">{dream.description}</span>
                </span>
                <span className={`dream-check ${isSelected ? "visible" : ""}`} aria-hidden="true">
                  ✓
                </span>
              </button>
            );
          })}
        </div>

        {error && <p className="field-error welcome-error" role="alert">{error}</p>}

        <div className="actions">
          <button type="button" className="btn-primary" onClick={handleContinue}>
            Continuar
          </button>
        </div>

        <p className="welcome-note">Leva menos de 1 minuto.</p>
      </section>
    </main>
  );
}

export default Welcome;
