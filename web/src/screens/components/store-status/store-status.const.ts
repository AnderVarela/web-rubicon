export enum StoreStatusVariant {
  // «Abierto ahora · hasta las 14:30»
  FULL = 'full',
  // «Abierto ahora»
  SHORT = 'short',
}

export const STORE_STATUS_MESSAGES = {
  open: 'status.open',
  closed: 'status.closed',
  until: 'status.until',
  opensToday: 'status.opensToday',
  opensTomorrow: 'status.opensTomorrow',
  opensOn: 'status.opensOn',
  noSchedule: 'status.noSchedule',
} as const;

export const DAY_MESSAGE_PREFIX = 'days.';
