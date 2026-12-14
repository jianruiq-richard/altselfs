import test from 'node:test';
import assert from 'node:assert/strict';
import { desktopStage, stageFilter } from './desktop-stage';

test('Desktop activity takes precedence over connection, including older billed clients', () => {
  const stage = (names: string[], count = 0) => desktopStage({
    conversionAnalyticsEvents: names.map(eventName => ({ eventName })),
    _count: { creditReservations: count },
  });
  assert.equal(stage([]), 'registered');
  assert.equal(stage(['sign_up', 'purchase']), 'registered');
  assert.equal(stage(['desktop_activated']), 'connected');
  assert.equal(stage(['desktop_first_message_sent']), 'used');
  assert.equal(stage(['desktop_activated', 'desktop_first_message_sent']), 'used');
  assert.equal(stage([], 1), 'used');
  assert.equal(stage(['desktop_activated'], 1), 'used');
});

test('filter only counts captured Desktop usage and excludes higher stages', () => {
  const used = stageFilter('used');
  assert.deepEqual(used.OR?.[1], { creditReservations: { some: {
    runId: { startsWith: 'desktop:' }, status: { in: ['CAPTURED', 'OVERDRAWN'] }, capturedCredits: { gt: 0 },
  } } });
  assert.deepEqual(stageFilter('connected').NOT, used);
  assert.deepEqual(stageFilter('registered').NOT, [{ conversionAnalyticsEvents: { some: { eventName: 'desktop_activated' } } }, used]);
  assert.deepEqual(stageFilter('other'), {});
});
