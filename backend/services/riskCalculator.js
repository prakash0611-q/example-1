function calculateRisk(data) {
  const chromium = Number(data.chromium);
  const lead = Number(data.lead);
  const arsenic = Number(data.arsenic);

  let score = 0;

  if (chromium > 3) score += 3;
  else if (chromium > 1) score += 2;
  else score += 1;

  if (lead > 1) score += 3;
  else if (lead > 0.5) score += 2;
  else score += 1;

  if (arsenic > 0.5) score += 3;
  else if (arsenic > 0.2) score += 2;
  else score += 1;

  let riskLevel = "Low";

  if (score >= 8) riskLevel = "High";
  else if (score >= 5) riskLevel = "Medium";

  return {
    score,
    riskLevel,
    message: `Predicted ${riskLevel} Health Risk`,
  };
}

module.exports = { calculateRisk };
