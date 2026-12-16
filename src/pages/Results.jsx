import { calculatePlan, formatCurrency } from "../utils/calculations";
import "./Results.css";

function Results({ data, onBack, onContinue }) {
  const { dream, name, age, contributionTime, desiredAmount, option, riskProfile } = data;
  const projection = calculatePlan({ age, contributionTime, desiredAmount, option, riskProfile });

  const firstName = name ? name.trim().split(/\s+/)[0] : "";
  const contributionRatio =
    projection.targetCapital > 0
      ? Math.min((projection.totalContributed / projection.targetCapital) * 100, 100)
      : 0;
  const returnRatio = Math.max(100 - contributionRatio, 0);

  return (
    <main className="page-shell">
      <section className="page-card results-card">
        <header className="page-header">
          <button type="button" className="back-button" onClick={onBack} aria-label="Voltar">
            ←
          </button>
          <span className="page-header-title">Seu resultado</span>
        </header>

        <div className="step-info">
          <div className="step-row">
            <span>Etapa 4 de 4</span>
            <span className="step-percent">100%</span>
          </div>
          <div className="progress-bar" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-fill" style={{ width: "100%" }}></div>
          </div>
        </div>

        <p className="results-eyebrow">Simulação personalizada</p>
        <h1 className="page-title">
          {firstName ? `${firstName}, este é o seu plano` : "Este é o seu plano"}
        </h1>
        <p className="page-subtitle">
          Para receber <strong>{formatCurrency(desiredAmount)}/mês</strong> no futuro, veja uma estimativa com base no seu perfil{" "}
          <strong>{projection.profileLabel.toLowerCase()}</strong>.
        </p>

        <div className="results-highlight">
          <div className="results-highlight-main">
            <p className="results-highlight-label">Aporte mensal sugerido</p>
            <p className="results-highlight-value">
              {formatCurrency(projection.suggestedMonthlyContribution)}
              <span className="results-highlight-period">/mês</span>
            </p>
          </div>
          <p className="results-highlight-note">
            Por {projection.targetYears} {projection.targetYears === 1 ? "ano" : "anos"} ({option.toLowerCase()}), até os{" "}
            <strong>{projection.targetAge} anos</strong>.
          </p>
        </div>

        <div className="results-stats">
          <div className="stat-card">
            <p className="stat-label">Patrimônio estimado</p>
            <p className="stat-value">{formatCurrency(projection.targetCapital)}</p>
            <p className="stat-hint">Para sustentar sua renda mensal</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Total aportado</p>
            <p className="stat-value">{formatCurrency(projection.totalContributed)}</p>
            <p className="stat-hint">Ao longo do período</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Rendimento estimado</p>
            <p className="stat-value stat-value-positive">{formatCurrency(projection.estimatedReturn)}</p>
            <p className="stat-hint">Diferença potencial gerada</p>
          </div>
        </div>

        <div className="results-breakdown">
          <div className="results-breakdown-header">
            <span>Composição estimada</span>
            <span className="results-breakdown-total">{formatCurrency(projection.targetCapital)}</span>
          </div>
          <div className="results-bar" aria-label="Composição do patrimônio">
            <div className="results-bar-contributed" style={{ width: `${contributionRatio}%` }} />
            <div className="results-bar-return" style={{ width: `${returnRatio}%` }} />
          </div>
          <div className="results-legend">
            <span className="legend-item">
              <span className="legend-dot legend-dot-contributed" /> Seus aportes
            </span>
            <span className="legend-item">
              <span className="legend-dot legend-dot-return" /> Rendimentos
            </span>
          </div>
        </div>

        <div className="results-monthly">
          <h2 className="results-summary-title">Médias mensais</h2>
          <div className="monthly-grid">
            <div className="monthly-card">
              <p className="monthly-label">Aporte médio / mês</p>
              <p className="monthly-value">{formatCurrency(projection.monthlyAverages.contribution)}</p>
            </div>
            <div className="monthly-card">
              <p className="monthly-label">Rendimento médio / mês</p>
              <p className="monthly-value monthly-value-positive">{formatCurrency(projection.monthlyAverages.return)}</p>
            </div>
            <div className="monthly-card">
              <p className="monthly-label">Renda desejada / mês</p>
              <p className="monthly-value">{formatCurrency(desiredAmount)}</p>
            </div>
          </div>
        </div>

        <div className="results-schedule">
          <div className="results-schedule-header">
            <div>
              <h2 className="results-summary-title">Calendário de projeção</h2>
              <p className="results-schedule-subtitle">Evolução estimada ano a ano do seu plano.</p>
            </div>
          </div>
          <div className="schedule-table-wrap">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Ano</th>
                  <th>Idade</th>
                  <th>Aporte/mês</th>
                  <th>Acumulado</th>
                  <th>Rendimento</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {projection.yearlyProjection.map((row) => (
                  <tr key={row.year}>
                    <td>{row.label}</td>
                    <td>{row.age}</td>
                    <td>{formatCurrency(row.monthlyAverageContribution)}</td>
                    <td>{formatCurrency(row.contributed)}</td>
                    <td className="schedule-positive">{formatCurrency(row.returns)}</td>
                    <td className="schedule-total">{formatCurrency(row.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="results-summary">
          <h2 className="results-summary-title">Resumo do seu plano</h2>
          <div className="summary-row">
            <span>Sonho</span>
            <strong>{dream || "—"}</strong>
          </div>
          <div className="summary-row">
            <span>Idade / contribuição</span>
            <strong>{age} anos · {contributionTime} {Number(contributionTime) === 1 ? "ano" : "anos"}</strong>
          </div>
          <div className="summary-row">
            <span>Renda desejada</span>
            <strong>{formatCurrency(desiredAmount)}/mês</strong>
          </div>
          <div className="summary-row">
            <span>Prazo</span>
            <strong>{option}</strong>
          </div>
          <div className="summary-row">
            <span>Perfil</span>
            <strong>{riskProfile}</strong>
          </div>
        </div>

        <p className="results-disclaimer">
          *Simulação ilustrativa, sem garantia de rentabilidade. Os valores são estimativas para fins de planejamento.
        </p>

        <div className="actions">
          <button type="button" className="btn-primary" onClick={onContinue}>
            Concluir meu plano
          </button>
          <button type="button" className="btn-secondary" onClick={onBack}>
            Ajustar respostas
          </button>
        </div>
      </section>
    </main>
  );
}

export default Results;
