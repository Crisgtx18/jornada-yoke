
import { useState } from "react";
import "./Formulario.css";

function Formulario({ onBack, onContinue, formData }) {
  const [age, setAge] = useState(formData.age || "");
  const [contributionTime, setContributionTime] = useState(
    formData.contributionTime || ""
  );
  const [desiredAmount, setDesiredAmount] = useState(
    formData.desiredAmount || ""
  );

  function handleSubmit(event) {
    event.preventDefault();

    if (!age || !contributionTime || !desiredAmount) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    if (
      Number(age) <= 0 ||
      Number(age) > 120 ||
      Number(contributionTime) < 0 ||
      Number(desiredAmount) <= 0
    ) {
      alert("Informe valores válidos.");
      return;
    }

    onContinue({
      age,
      contributionTime,
      desiredAmount,
    });
  }

  return (
    <main className="form-container">
      <section className="form-content">

        <header className="form-header">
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
          <span>Etapa 1 de 3</span>

          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
        </div>

        <h1>Para começar, precisamos te conhecer melhor.</h1>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="age">
              Quantos anos você tem hoje?
            </label>

            <input
              id="age"
              type="number"
              placeholder="Ex: 35"
              value={age}
              onChange={(event) => setAge(event.target.value)}
              min="1"
              max="120"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contributionTime">
              Há quanto tempo você contribui?
            </label>

            <input
              id="contributionTime"
              type="number"
              placeholder="Ex: 10"
              value={contributionTime}
              onChange={(event) =>
                setContributionTime(event.target.value)
              }
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="desiredAmount">
              Quanto você gostaria de receber por mês no futuro?
            </label>

            <div className="currency-input">
              <span>R$</span>

              <input
                id="desiredAmount"
                type="number"
                placeholder="Ex: 5.000,00"
                value={desiredAmount}
                onChange={(event) =>
                  setDesiredAmount(event.target.value)
                }
                min="0.01"
                step="0.01"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="form-continue-button"
          >
            Continuar
          </button>

        </form>

      </section>
    </main>
  );
}

export default Formulario;
