import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

test('the public directory contains no briefing replays', () => {
  const files = readdirSync(join(import.meta.dirname, '../public'), { recursive: true });
  assert.deepEqual(files.filter(file => /briefing-trace-replay.*\.html$/i.test(file)), []);
});

test('replay generation keeps raw audit data outside public', t => {
  const root = mkdtempSync(join(tmpdir(), 'minaco-replay-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const script = 'generate-briefing-trace-replay.ts';
  mkdirSync(join(root, 'scripts'));
  mkdirSync(join(root, 'public', 'nested'), { recursive: true });
  copyFileSync(join(import.meta.dirname, script), join(root, 'scripts', script));
  writeFileSync(join(root, 'fixture.json'), '{"marker":"fixture-only"}');
  const run = (...args) => spawnSync(process.execPath, [
    '--import', import.meta.resolve('tsx'), join(root, 'scripts', script), 'fixture.json', ...args,
  ], { cwd: root, encoding: 'utf8' });

  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.match(readFileSync(join(root, 'outputs/briefing-traces/briefing-trace-replay.html'), 'utf8'), /fixture-only/);
  symlinkSync(join(root, 'public'), join(root, 'alias'), 'dir');
  symlinkSync(join(root, 'public/exposed.html'), join(root, 'file.html'));
  for (const dest of ['public/nested/file.html', 'outputs/../public/exposed.html', 'alias/file.html', 'file.html']) {
    const denied = run(dest);
    assert.notEqual(denied.status, 0);
    assert.match(denied.stderr, /outside public/);
  }
  assert.deepEqual(readdirSync(join(root, 'public'), { recursive: true }), ['nested']);
});
