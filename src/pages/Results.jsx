import { useState } from "react";
import { calculatePlan, formatCurrency } from "../utils/calculations";
import "./Results.css";

const WEEK_DAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const MONTH_NAMES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

function getMonthMatrix(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];

  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);

  return { cells, daysInMonth };
}

function Results({ data, onBack, onContinue }) {
  const { dream, name, age, contributionTime, monthlySalary, desiredAmount, option, riskProfile } = data;
  const projection = calculatePlan({ age, contributionTime, desiredAmount, option, riskProfile });

  const today = new Date();
  const [calendarMonth, setCalendarMonth] = useState(today.getMonth());
  const [calendarYear, setCalendarYear] = useState(today.getFullYear());
  const [payDay, setPayDay] = useState(5);

  const firstName = name ? name.trim().split(/\s+/)[0] : "";
  const contributionRatio =
    projection.targetCapital > 0
      ? Math.min((projection.totalContributed / projection.targetCapital) * 100, 100)
      : 0;
  const returnRatio = Math.max(100 - contributionRatio, 0);
  const salaryNumber = Number(monthlySalary) || 0;
  const salaryPercent = salaryNumber > 0 ? (projection.suggestedMonthlyContribution / salaryNumber) * 100 : 0;

  const { cells, daysInMonth } = getMonthMatrix(calendarYear, calendarMonth);
  const safePayDay = Math.min(Math.max(Number(payDay) || 1, 1), daysInMonth);

  function changeMonth(delta) {
    const next = new Date(calendarYear, calendarMonth + delta, 1);
    setCalendarMonth(next.getMonth());
    setCalendarYear(next.getFullYear());
  }

  const upcomingMonths = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(calendarYear, calendarMonth + i, 1);
    return {
      key: `${d.getFullYear()}-${d.getMonth()}`,
      label: `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`,
      short: MONTH_NAMES[d.getMonth()].slice(0, 3),
      day: Math.min(safePayDay, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()),
      month: d.getMonth(),
      year: d.getFullYear(),
    };
  });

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
            {salaryNumber > 0 && (
              <>
                {" "}Isso equivale a <strong>{salaryPercent.toFixed(1)}%</strong> do seu salário atual.
              </>
            )}
          </p>
        </div>

        <div className="results-stats">
          <div className="stat-card">
            <p className="stat-label">Salário mensal atual</p>
            <p className="stat-value">{salaryNumber > 0 ? formatCurrency(salaryNumber) : "—"}</p>
            <p className="stat-hint">
              {salaryNumber > 0 ? `${salaryPercent.toFixed(1)}% do salário para o aporte` : "Informe no formulário"}
            </p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Patrimônio estimado</p>
            <p className="stat-value">{formatCurrency(projection.targetCapital)}</p>
            <p className="stat-hint">Para sustentar sua renda mensal</p>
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

        <div className="results-planner">
          <div className="planner-header">
            <div>
              <h2 className="results-summary-title">Planner mensal</h2>
              <p className="results-schedule-subtitle">Escolha o dia do seu aporte e acompanhe seu calendário mensal.</p>
            </div>
            <div className="planner-payday">
              <label htmlFor="payDay">Dia do aporte</label>
              <input
                id="payDay"
                className="planner-payday-input"
                type="number"
                min="1"
                max={daysInMonth}
                value={payDay}
                onChange={(e) => setPayDay(e.target.value)}
              />
            </div>
          </div>

          <div className="calendar-card">
            <div className="calendar-nav">
              <button type="button" className="calendar-nav-btn" onClick={() => changeMonth(-1)} aria-label="Mês anterior">‹</button>
              <div className="calendar-month-label">
                <strong>{MONTH_NAMES[calendarMonth]}</strong>
                <span>{calendarYear}</span>
              </div>
              <button type="button" className="calendar-nav-btn" onClick={() => changeMonth(1)} aria-label="Próximo mês">›</button>
            </div>

            <div className="calendar-weekdays">
              {WEEK_DAYS.map((day) => (
                <span key={day} className="calendar-weekday">{day}</span>
              ))}
            </div>

            <div className="calendar-grid">
              {cells.map((day, index) => {
                const isPayDay = day === safePayDay;
                const isToday =
                  day === today.getDate() &&
                  calendarMonth === today.getMonth() &&
                  calendarYear === today.getFullYear();
                return (
                  <div
                    key={`${calendarYear}-${calendarMonth}-${index}`}
                    className={`calendar-cell ${!day ? "empty" : ""} ${isPayDay ? "payday" : ""} ${isToday ? "today" : ""}`}
                  >
                    {day && <span className="calendar-day-number">{day}</span>}
                    {isPayDay && <span className="calendar-day-dot" aria-hidden="true" />}
                  </div>
                );
              })}
            </div>

            <div className="calendar-legend">
              <span className="calendar-legend-item"><span className="calendar-legend-dot payday-dot" /> Dia do aporte</span>
              <span className="calendar-legend-item"><span className="calendar-legend-dot today-dot" /> Hoje</span>
            </div>
          </div>

          <div className="planner-upcoming">
            <p className="planner-upcoming-title">Próximos aportes planejados</p>
            <div className="planner-upcoming-list">
              {upcomingMonths.map((item) => (
                <div key={item.key} className="planner-upcoming-item">
                  <div className="planner-upcoming-date">
                    <span className="planner-upcoming-month">{item.short}</span>
                    <span className="planner-upcoming-day">{item.day}</span>
                  </div>
                  <div className="planner-upcoming-info">
                    <strong>{item.label}</strong>
                    <span>Aporte sugerido: {formatCurrency(projection.suggestedMonthlyContribution)}</span>
                  </div>
                  <span className="planner-upcoming-badge">Planejado</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="results-schedule">
          <div className="results-schedule-header">
            <div>
              <h2 className="results-summary-title">Calendário de projeção anual</h2>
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
            <span>Salário mensal atual</span>
            <strong>{salaryNumber > 0 ? formatCurrency(salaryNumber) : "—"}</strong>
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
