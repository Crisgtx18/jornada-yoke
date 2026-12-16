import { calculatePlan, formatCurrency } from "../utils/calculations";
import "./Results.css";

function Results({ data, onBack, onContinue }) {
  const { dream, age, contributionTime, desiredAmount, option } = data;
  const projection = calculatePlan(data);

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
          <div className="progress-bar" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-fill results-progress"></div>
          </div>
        </div>

        <h1>Confira seu planejamento!</h1>
        <p className="results-description">
          Com base nos seus dados, preparamos uma projeção para você alcançar seu objetivo aos{" "}
          <strong>{projection.targetAge} anos</strong>.
        </p>

        <div className="summary-card highlight">
          <p>Aporte mensal sugerido ({option})</p>
          <strong>{formatCurrency(projection.suggestedMonthlyContribution)} / mês</strong>
        </div>

        <div className="summary-card highlight">
          <p>Patrimônio estimado para gerar {formatCurrency(desiredAmount)}/mês</p>
          <strong>{formatCurrency(projection.targetCapital)}</strong>
        </div>

        <div className="summary-card">
          <p>Sonho escolhido</p>
          <strong>{dream}</strong>
        </div>

        <div className="summary-card">
          <p>Idade atual e tempo de contribuição</p>
          <strong>
            {age} anos · {contributionTime} {Number(contributionTime) === 1 ? "ano" : "anos"} de contribuição
          </strong>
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