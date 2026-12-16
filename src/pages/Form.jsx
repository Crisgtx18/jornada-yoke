import { useState } from "react";
import "./Form.css";

function Form({ onBack, onContinue, formData, dream }) {
  const [name, setName] = useState(formData.name || "");
  const [age, setAge] = useState(formData.age || "");
  const [contributionTime, setContributionTime] = useState(formData.contributionTime || "");
  const [monthlySalary, setMonthlySalary] = useState(formData.monthlySalary || "");
  const [desiredAmount, setDesiredAmount] = useState(formData.desiredAmount || "");
  const [errors, setErrors] = useState({});

  function validate() {
    const nextErrors = {};
    const trimmedName = name.trim();
    const ageNum = Number(age);
    const contributionNum = Number(contributionTime);
    const salaryNum = Number(monthlySalary);
    const amountNum = Number(desiredAmount);

    if (!trimmedName) nextErrors.name = "Informe seu nome.";
    else if (trimmedName.length < 2) nextErrors.name = "Use pelo menos 2 caracteres.";

    if (age === "") nextErrors.age = "Informe sua idade.";
    else if (!Number.isFinite(ageNum) || ageNum < 16 || ageNum > 100)
      nextErrors.age = "Digite uma idade entre 16 e 100 anos.";

    if (contributionTime === "") nextErrors.contributionTime = "Informe o tempo de contribuição.";
    else if (!Number.isFinite(contributionNum) || contributionNum < 0 || contributionNum > 80)
      nextErrors.contributionTime = "Digite um valor entre 0 e 80 anos.";
    else if (age !== "" && contributionNum > ageNum)
      nextErrors.contributionTime = "Não pode ser maior que a sua idade.";

    if (monthlySalary === "") nextErrors.monthlySalary = "Informe seu salário mensal atual.";
    else if (!Number.isFinite(salaryNum) || salaryNum < 100)
      nextErrors.monthlySalary = "Digite um salário válido (mínimo R$ 100).";
    else if (salaryNum > 10000000)
      nextErrors.monthlySalary = "Digite um valor de até R$ 10.000.000.";

    if (desiredAmount === "") nextErrors.desiredAmount = "Informe o valor mensal desejado.";
    else if (!Number.isFinite(amountNum) || amountNum < 100)
      nextErrors.desiredAmount = "O valor mínimo é R$ 100.";
    else if (amountNum > 1000000)
      nextErrors.desiredAmount = "Digite um valor de até R$ 1.000.000.";

    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onContinue({
      name: name.trim(),
      age,
      contributionTime,
      monthlySalary,
      desiredAmount,
    });
  }

  function setField(field, value) {
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }

    if (field === "name") setName(value);
    if (field === "age") setAge(value);
    if (field === "contributionTime") setContributionTime(value);
    if (field === "monthlySalary") setMonthlySalary(value);
    if (field === "desiredAmount") setDesiredAmount(value);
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
            <span>Etapa 1 de 4</span>
            <span className="step-percent">25%</span>
          </div>
          <div className="progress-bar" role="progressbar" aria-valuenow={25} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-fill" style={{ width: "25%" }}></div>
          </div>
        </div>

        {dream && (
          <p className="form-dream-pill">
            <span className="form-dream-label">Seu sonho:</span> {dream}
          </p>
        )}

        <h1 className="page-title">Vamos conhecer você</h1>
        <p className="page-subtitle">
          Essas informações nos ajudam a montar uma estimativa personalizada para o seu futuro.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Como você gostaria de ser chamado(a)?</label>
            <input
              id="name"
              className={`input ${errors.name ? "has-error" : ""}`}
              type="text"
              placeholder="Ex: Maria"
              value={name}
              onChange={(e) => setField("name", e.target.value)}
              autoComplete="name"
              maxLength={40}
            />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="age">Sua idade</label>
              <input
                id="age"
                className={`input ${errors.age ? "has-error" : ""}`}
                type="number"
                placeholder="Ex: 30"
                value={age}
                onChange={(e) => setField("age", e.target.value)}
                min="16"
                max="100"
                inputMode="numeric"
              />
              {errors.age && <p className="field-error">{errors.age}</p>}
            </div>

            <div className="field">
              <label htmlFor="contributionTime">Tempo de contribuição (anos)</label>
              <input
                id="contributionTime"
                className={`input ${errors.contributionTime ? "has-error" : ""}`}
                type="number"
                placeholder="Ex: 5"
                value={contributionTime}
                onChange={(e) => setField("contributionTime", e.target.value)}
                min="0"
                max="80"
                inputMode="numeric"
              />
              {errors.contributionTime && <p className="field-error">{errors.contributionTime}</p>}
            </div>
          </div>

          <div className="field">
            <label htmlFor="monthlySalary">Qual é o seu salário mensal atual?</label>
            <p className="field-hint">Isso ajuda a comparar o aporte sugerido com a sua renda.</p>
            <div className={`input-prefix-wrap ${errors.monthlySalary ? "has-error" : ""}`}>
              <span className="input-prefix">R$</span>
              <input
                id="monthlySalary"
                className="input"
                type="number"
                placeholder="3.000"
                value={monthlySalary}
                onChange={(e) => setField("monthlySalary", e.target.value)}
                min="100"
                step="100"
                inputMode="numeric"
              />
            </div>
            {errors.monthlySalary && <p className="field-error">{errors.monthlySalary}</p>}
          </div>

          <div className="field">
            <label htmlFor="desiredAmount">Quanto você gostaria de receber por mês no futuro?</label>
            <p className="field-hint">Pense em um valor que cubra o estilo de vida que você deseja.</p>
            <div className={`input-prefix-wrap ${errors.desiredAmount ? "has-error" : ""}`}>
              <span className="input-prefix">R$</span>
              <input
                id="desiredAmount"
                className="input"
                type="number"
                placeholder="5.000"
                value={desiredAmount}
                onChange={(e) => setField("desiredAmount", e.target.value)}
                min="100"
                step="100"
                inputMode="numeric"
              />
            </div>
            {errors.desiredAmount && <p className="field-error">{errors.desiredAmount}</p>}
          </div>

          <div className="actions">
            <button type="submit" className="btn-primary">
              Continuar
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default Form;
