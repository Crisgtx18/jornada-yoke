export function calculatePlan({ age, contributionTime, desiredAmount, option }) {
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

  // Estimated capital needed (sustainable withdrawal rule ~0.5% monthly / 6% yearly)
  const targetCapital = monthlyGoal * 200;

  // Conservative estimated monthly rate (0.65%)
  const monthlyRate = 0.0065;
  const months = targetYears * 12;

  // Required monthly contribution using future value of an annuity
  const factor = (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
  const suggestedMonthlyContribution = factor > 0 ? targetCapital / factor : 0;

  // Small bonus for previous contribution experience
  const experienceBonus = pastYears > 0 ? Math.min(pastYears * 0.015, 0.2) : 0;
  const adjustedContribution = suggestedMonthlyContribution * (1 - experienceBonus);

  return {
    targetYears,
    targetAge,
    targetCapital,
    suggestedMonthlyContribution: adjustedContribution,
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
