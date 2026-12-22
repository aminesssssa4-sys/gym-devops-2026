function calculateWaitHours(plan) {
  if (plan === 'базовый') return 72;
  if (plan === 'плюс') return 24;
  return 72;
}

module.exports = { calculateWaitHours };
