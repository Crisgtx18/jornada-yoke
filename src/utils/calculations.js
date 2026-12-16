export function calculatePlan({ age, contributionTime, desiredAmount, option, riskProfile }) {
  const currentAge = Number(age) || 0;
  const pastYears = Number(contributionTime) || 0;
  const monthlyGoal = Number(desiredAmount) || 0;

  // Map selected timeframe (Step 2) to years
  const yearsMap = {
    "Até 2 anos": 2,
    "De 2 a 5 anos": 5,
    "Mais de 5 anos": 10,
  };

  const targetYears = yearsMap[option] || 5;
  const targetAge = currentAge + targetYears;

  // Withdrawal rate by risk profile (monthly). More conservative = needs more capital.
  const profileConfig = {
    Conservador: { monthlyRate: 0.005, withdrawalRate: 0.0045, label: "Conservador" },
    Moderado: { monthlyRate: 0.0065, withdrawalRate: 0.005, label: "Moderado" },
    Arrojado: { monthlyRate: 0.0085, withdrawalRate: 0.0055, label: "Arrojado" },
  };

  const config = profileConfig[riskProfile] || profileConfig.Moderado;

  // Estimated capital needed for sustainable monthly income
  const targetCapital = config.withdrawalRate > 0 ? monthlyGoal / config.withdrawalRate : monthlyGoal * 200;

  // Required monthly contribution using future value of an annuity
  const monthlyRate = config.monthlyRate;
  const months = targetYears * 12;
  const factor = months > 0 ? (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate : 0;
  const suggestedMonthlyContribution = factor > 0 ? targetCapital / factor : targetCapital;

  // Small bonus for previous contribution experience (max 20%)
  const experienceBonus = pastYears > 0 ? Math.min(pastYears * 0.015, 0.2) : 0;
  const adjustedContribution = suggestedMonthlyContribution * (1 - experienceBonus);

  // Total amount user will contribute over the period
  const totalContributed = adjustedContribution * months;
  const estimatedReturn = Math.max(targetCapital - totalContributed, 0);

  // Year-by-year projection (calendar/schedule)
  const yearlyProjection = [];
  let balance = 0;
  let contributedSoFar = 0;

  for (let year = 1; year <= targetYears; year++) {
    let yearlyReturn = 0;
    for (let month = 1; month <= 12; month++) {
      const interest = balance * monthlyRate;
      yearlyReturn += interest;
      balance += interest + adjustedContribution;
      contributedSoFar += adjustedContribution;
    }

    yearlyProjection.push({
      year,
      label: `Ano ${year}`,
      age: currentAge + year,
      contributed: contributedSoFar,
      yearlyContribution: adjustedContribution * 12,
      returns: balance - contributedSoFar,
      yearlyReturn,
      total: balance,
      monthlyAverageContribution: adjustedContribution,
      monthlyAverageReturn: yearlyReturn / 12,
    });
  }

  const monthlyAverages = {
    contribution: adjustedContribution,
    return: months > 0 ? estimatedReturn / months : 0,
    totalGrowth: months > 0 ? (targetCapital - (yearlyProjection[0]?.total || 0)) / Math.max(months - 12, 1) : 0,
  };

  return {
    targetYears,
    targetAge,
    targetCapital,
    suggestedMonthlyContribution: adjustedContribution,
    totalContributed,
    estimatedReturn,
    monthlyRate,
    profileLabel: config.label,
    yearlyProjection,
    monthlyAverages,
  };
}

export function formatCurrency(value) {
  const number = Number(value);
  if (Number.isNaN(number)) return "R$ 0,00";

  return number.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function formatCompactCurrency(value) {
  const number = Number(value);
  if (Number.isNaN(number)) return "R$ 0";
  return number.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}
