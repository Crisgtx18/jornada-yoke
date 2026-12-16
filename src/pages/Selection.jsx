
import { useState } from "react";
import "./Selection.css";

function Selection({ onBack, onContinue }) {
  const [selectedOption, setSelectedOption] = useState("");

  function handleContinue() {
    if (!selectedOption) {
      alert("Por favor, selecione uma opção.");
      return;
    }

    onContinue(selectedOption);
  }

  return (
    <main className="selection-container">
      <section className="selection-content">

        <header className="selection-header">
          <button
            type="button"
            className="back-button"
            onClick={onBack}
            aria-label="Voltar"
          >
            ←
          </button>

          <span>Planeje seu futuro</span>
        </header>

        <div className="step-info">
          <span>Etapa 2 de 3</span>

          <div className="progress-bar">
            <div className="progress-fill selection-progress"></div>
          </div>
        </div>

        <h1>Vamos conhecer um pouco mais sobre seus planos.</h1>

        <div className="selection-group">
          <label htmlFor="timeframe">
            Quando você pretende realizar seu objetivo?
          </label>

          <select
            id="timeframe"
            value={selectedOption}
            onChange={(event) =>
              setSelectedOption(event.target.value)
            }
          >
            <option value="">Selecione uma opção</option>
            <option value="Até 2 anos">Até 2 anos</option>
            <option value="De 2 a 5 anos">De 2 a 5 anos</option>
            <option value="Mais de 5 anos">Mais de 5 anos</option>
          </select>
        </div>

        <button
          type="button"
          className="selection-continue-button"
          onClick={handleContinue}
        >
          Continuar
        </button>

      </section>
    </main>
  );
}

export default Selection;
