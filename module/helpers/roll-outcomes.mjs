/** Classify a d100 check using How to be a Hero's existing critical thresholds. */
export function classifyAbilityOutcome(rollTotal, targetValue) {
  const target = Number(targetValue);
  const total = Number(rollTotal);
  const criticalThreshold = Math.floor(target * 0.1);
  const fumbleThreshold = Math.ceil(100 - (100 - target) * 0.1);
  if (total <= criticalThreshold) return "critical-success";
  if (total >= fumbleThreshold) return "critical-failure";
  if (total <= target) return "success";
  return "failure";
}

/** Accessible result markup shared by roll dialogs, legacy rolls and rerolls. */
export function renderAbilityOutcome(outcome) {
  const labels = {
    "critical-failure": "! Critical Failure",
    failure: "Failure",
    success: "Success",
    "critical-success": "! Critical Success"
  };
  const safeOutcome = Object.prototype.hasOwnProperty.call(labels, outcome) ? outcome : "failure";
  return `<span class="htbah-roll-outcome htbah-roll-outcome--${safeOutcome}" data-outcome="${safeOutcome}"><strong>${labels[safeOutcome]}</strong></span>`;
}
