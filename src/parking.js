export const MAX_SPOTS = 20;

export function normalizePlate(value = '') {
  return value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function formatPlate(value = '') {
  const normalized = normalizePlate(value);
  if (normalized.length === 7) return `${normalized.slice(0, 3)}-${normalized.slice(3)}`;
  return normalized;
}

export function calculateCharge(entryAt, exitAt = Date.now()) {
  const elapsedMilliseconds = Math.max(0, exitAt - entryAt);
  const hours = Math.max(1, Math.ceil(elapsedMilliseconds / (60 * 60 * 1000)));
  const amount = hours <= 1 ? 10 : 10 + ((hours - 1) * 5);
  return { hours, amount };
}

export function formatCurrency(amount) {
  return amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function formatDuration(hours) {
  return hours === 1 ? '1 hora' : `${hours} horas`;
}

export function getAvailability(vehicles, maxSpots = MAX_SPOTS) {
  return { occupied: vehicles.length, available: Math.max(0, maxSpots - vehicles.length), isFull: vehicles.length >= maxSpots };
}
