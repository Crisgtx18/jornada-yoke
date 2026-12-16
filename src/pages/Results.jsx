
import "./Results.css";

function Results({ data, onBack, onContinue }) {
  const { dream, age, contributionTime, desiredAmount, option } = data;

  function formatCurrency(value) {
    const number = Number(value);
    if (Number.isNaN(number)) return "R$ 0,00";

    return number.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  return (
    <main className="results-container">
      <section className="results-content">
        <header className="results-header">
          <button
            type="button"
            className="back-button"
            onClick={onBack}
            aria-label="Voltar"
          >
            ←
          </button>
          <span>Resumo do seu plano</span>
        </header>

        <div className="step-info">
          <span>Etapa 3 de 3</span>
          <div className="progress-bar">
            <div className="progress-fill results-progress"></div>
          </div>
        </div>

        <h1>Confira seu planejamento!</h1>
        <p className="results-description">
          Veja os dados que você informou para planejar seu futuro.
        </p>

        <div className="summary-card">
          <p>Sonho escolhido</p>
          <strong>{dream}</strong>
        </div>

        <div className="summary-card">
          <p>Sua idade atual</p>
          <strong>{age} anos</strong>
        </div>

        <div className="summary-card">
          <p>Tempo de contribuição</p>
          <strong>{contributionTime} anos</strong>
        </div>

        <div className="summary-card">
          <p>Valor mensal desejado</p>
          <strong>{formatCurrency(desiredAmount)}</strong>
        </div>

        <div className="summary-card">
          <p>Prazo do seu objetivo</p>
          <strong>{option}</strong>
        </div>

        <button
          type="button"
          className="results-continue"
          onClick={onContinue}
        >
          Ver minha surpresa
        </button>
      </section>
    </main>
  );
}

export default Results;
