import { useState } from "react";
import "./Selection.css";

const timeOptions = [
  { value: "Até 2 anos", label: "Até 2 anos", hint: "Meta de curto prazo" },
  { value: "De 2 a 5 anos", label: "De 2 a 5 anos", hint: "Planejamento de médio prazo" },
  { value: "Mais de 5 anos", label: "Mais de 5 anos", hint: "Construção de longo prazo" },
];

const riskOptions = [
  {
    value: "Conservador",
    label: "Conservador",
    hint: "Mais segurança, menor oscilação.",
    icon: "🛡️",
  },
  {
    value: "Moderado",
    label: "Moderado",
    hint: "Equilíbrio entre segurança e crescimento.",
    icon: "⚖️",
  },
  {
    value: "Arrojado",
    label: "Arrojado",
    hint: "Maior potencial, com mais oscilações.",
    icon: "🚀",
  },
];

function Selection({ onBack, onContinue, initialOption, initialRisk }) {
  const [selectedOption, setSelectedOption] = useState(initialOption || "");
  const [riskProfile, setRiskProfile] = useState(initialRisk || "");
  const [errors, setErrors] = useState({});

  function handleContinue() {
    const nextErrors = {};
    if (!selectedOption) nextErrors.option = "Selecione um prazo.";
    if (!riskProfile) nextErrors.risk = "Selecione um perfil.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onContinue({ option: selectedOption, risk: riskProfile });
  }

  return (
    <main className="page-shell">
      <section className="page-card">
        <header className="page-header">
          <button type="button" className="back-button" onClick={onBack} aria-label="Voltar">
            ←
          </button>
          <span className="page-header-title">Seu plano</span>
        </header>

        <div className="step-info">
          <div className="step-row">
            <span>Etapa 2 de 4</span>
            <span className="step-percent">50%</span>
          </div>
          <div className="progress-bar" role="progressbar" aria-valuenow={50} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-fill" style={{ width: "50%" }}></div>
          </div>
        </div>

        <h1 className="page-title">Defina seu objetivo</h1>
        <p className="page-subtitle">
          Escolha o prazo e o perfil que mais combinam com você. Isso ajuda a personalizar a simulação.
        </p>

        <div className="field">
          <span className="field-label">Quando você pretende realizar seu objetivo?</span>
          <div className="option-list">
            {timeOptions.map((item) => {
              const isSelected = selectedOption === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  className={`option-card ${isSelected ? "selected" : ""}`}
                  onClick={() => {
                    setSelectedOption(item.value);
                    setErrors((prev) => ({ ...prev, option: undefined }));
                  }}
                  aria-pressed={isSelected}
                >
                  <span className="option-radio" aria-hidden="true">
                    <span className="option-radio-dot" />
                  </span>
                  <span className="option-content">
                    <span className="option-title">{item.label}</span>
                    <span className="option-hint">{item.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>
          {errors.option && <p className="field-error">{errors.option}</p>}
        </div>

        <div className="field">
          <span className="field-label">Qual é o seu perfil de investimento?</span>
          <div className="risk-grid">
            {riskOptions.map((item) => {
              const isSelected = riskProfile === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  className={`risk-card ${isSelected ? "selected" : ""}`}
                  onClick={() => {
                    setRiskProfile(item.value);
                    setErrors((prev) => ({ ...prev, risk: undefined }));
                  }}
                  aria-pressed={isSelected}
                >
                  <span className="risk-icon" aria-hidden="true">{item.icon}</span>
                  <span className="risk-title">{item.label}</span>
                  <span className="risk-hint">{item.hint}</span>
                </button>
              );
            })}
          </div>
          {errors.risk && <p className="field-error">{errors.risk}</p>}
        </div>

        <div className="actions">
          <button type="button" className="btn-primary" onClick={handleContinue}>
            Ver meu plano
          </button>
        </div>
      </section>
    </main>
  );
}

export default Selection;
