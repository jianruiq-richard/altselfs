import test from 'node:test';
import assert from 'node:assert/strict';
import { prepareDesktopAccount } from './desktop-onboarding';

test('guest cannot initialize billing', async () => {
  assert.equal(await prepareDesktopAccount(async () => null, async () => assert.fail()), null);
});

test('both entry points require the authenticated product user before initializing capacity', async () => {
  const calls: string[] = [];
  const user = { id: 'user&example' };
  const result = await prepareDesktopAccount(async () => {
    calls.push('user');
    return user;
  }, async path => { calls.push(path); });
  assert.equal(result, user);
  assert.deepEqual(calls, ['user', '/internal/billing/capacity?investorId=user%26example']);
});

test('setup errors prevent success, and a retry can finish the same account', async () => {
  await assert.rejects(prepareDesktopAccount(async () => { throw Error('database'); }, async () => assert.fail()), /database/);
  const resolve = async () => ({ id: 'same' });
  await assert.rejects(prepareDesktopAccount(resolve, async () => { throw Error('capacity'); }), /capacity/);
  assert.deepEqual(await prepareDesktopAccount(resolve, async () => ({})), { id: 'same' });
});
