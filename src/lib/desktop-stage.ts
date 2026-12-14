import type { Prisma } from '@prisma/client';

export const stageLabels = {
  registered: 'Registered',
  connected: 'Desktop connected',
  used: 'Desktop used',
} as const;
export type DesktopStage = keyof typeof stageLabels;

const activation = 'desktop_activated';
const firstMessage = 'desktop_first_message_sent';
const captured = {
  runId: { startsWith: 'desktop:' },
  status: { in: ['CAPTURED', 'OVERDRAWN'] },
  capturedCredits: { gt: 0 },
} satisfies Prisma.CreditReservationWhereInput;

// One event per user and milestone. Delivery to analytics is independent of the event itself.
export const desktopStageSelect = {
  conversionAnalyticsEvents: {
    where: { eventName: { in: [activation, firstMessage] } },
    select: { eventName: true },
  },
  _count: { select: { creditReservations: { where: captured } } },
} satisfies Prisma.UserSelect;

export function desktopStage(user: Prisma.UserGetPayload<{ select: typeof desktopStageSelect }>): DesktopStage {
  const events = user.conversionAnalyticsEvents;
  if (user._count.creditReservations > 0 || events.some(e => e.eventName === firstMessage)) return 'used';
  return events.some(e => e.eventName === activation) ? 'connected' : 'registered';
}

export function stageFilter(stage?: string | null): Prisma.UserWhereInput {
  const connected = { conversionAnalyticsEvents: { some: { eventName: activation } } };
  const used = { OR: [
    { conversionAnalyticsEvents: { some: { eventName: firstMessage } } },
    { creditReservations: { some: captured } },
  ] };
  switch (stage) {
    case 'used': return used;
    case 'connected': return { ...connected, NOT: used };
    case 'registered': return { NOT: [connected, used] };
    default: return {};
  }
}
