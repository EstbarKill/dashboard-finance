export function requireRole(user: any, roles: string[]) {
  if (!user || typeof user !== 'object') return false;
  if (!user.role) return false;
  return roles.includes(user.role);
}
