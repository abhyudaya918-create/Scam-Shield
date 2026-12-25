function analyse(message) {
  // Cut at a space that follows . ! or ?, or at a new line (links stay whole)
  const sentences = message.split(/(?<=[.!?])\s+|\n+/);
  let score = 0;
  const reasons = [];

  for (const rule of RULES) {
    // Is there any sentence that matches and is not a warning?
    const found = sentences.some(s => rule.find.test(s) && !(rule.ignore && rule.ignore.test(s)));
    if (found) {
      score += rule.points;
      reasons.push(rule.reason);
    }
  }

  score = Math.min(score, 100);

  let level = "Low";
  if (score >= 60) level = "High";
  else if (score >= 30) level = "Medium";

  return { score, level, reasons };
}
