export function canAccessKnowledge(user, positionId) {
  if (!user) return false;
  if (user.role === 'admin') return true;
  if (user.role !== 'employee') return false;
  if (!positionId) return true;
  if (user.positionIds?.length) return user.positionIds.includes(positionId);
  return true;
}

export function canAccessExperience(user) {
  if (!user) return false;
  if (user.role === 'admin' || user.role === 'employee') return true;
  return false;
}

export function canAccessHiring(user) {
  return !!user;
}