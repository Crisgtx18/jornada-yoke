import { calculatePlan, formatCurrency } from "../utils/calculations";
import "./Surprise.css";

function Surprise({ data, onRestart }) {
  const { name, dream, desiredAmount } = data;
  const projection = calculatePlan(data);
  const firstName = name ? name.trim().split(/\s+/)[0] : "";

  return (
    <main className="page-shell surprise-shell">
      <section className="page-card surprise-card">
        <div className="surprise-confetti" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="surprise-badge">Plano criado</div>
        <div className="surprise-icon" aria-hidden="true">🎉</div>

        <h1 className="page-title surprise-title">
          {firstName ? `Parabéns, ${firstName}!` : "Parabéns!"}
        </h1>
        <p className="page-subtitle surprise-subtitle">
          Você deu um passo real em direção ao seu sonho. O mais importante é começar — e você já começou.
        </p>

        <div className="surprise-goal">
          <p className="surprise-goal-label">Seu sonho</p>
          <p className="surprise-goal-value">{dream || "Seu futuro financeiro"}</p>
        </div>

        <div className="surprise-metrics">
          <div className="surprise-metric">
            <p className="surprise-metric-label">Meta mensal</p>
            <p className="surprise-metric-value">{formatCurrency(desiredAmount)}</p>
          </div>
          <div className="surprise-metric">
            <p className="surprise-metric-label">Aporte sugerido</p>
            <p className="surprise-metric-value">{formatCurrency(projection.suggestedMonthlyContribution)}</p>
          </div>
        </div>

        <div className="surprise-next">
          <h2 className="surprise-next-title">Próximos passos</h2>
          <ul className="surprise-list">
            <li>Separe seu aporte mensal assim que receber sua renda.</li>
            <li>Revise seu plano a cada 6 meses conforme sua vida muda.</li>
            <li>Mantenha a consistência: pequenos passos geram grandes resultados.</li>
          </ul>
        </div>

        <div className="actions">
          <button type="button" className="btn-primary" onClick={onRestart}>
            Criar novo plano
          </button>
        </div>
      </section>
    </main>
  );
}

export default Surprise;
