import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

test('marketplace exposes one policy-complete npm plugin', () => {
  const value = JSON.parse(readFileSync(join(root, '.agents/plugins/marketplace.json'), 'utf8'));
  assert.equal(value.name, 'ours-codex-marketplace');
  assert.equal(value.interface.displayName, 'ours.network for Codex');
  assert.equal(new Set(value.plugins.map((plugin) => plugin.name)).size, value.plugins.length);
  const plugin = value.plugins[0];
  assert.equal(plugin.name, 'ours');
  assert.deepEqual(plugin.source, { source: 'npm', package: '@ours.network/codex', version: '^0.9.1', registry: 'https://registry.npmjs.org' });
  assert.deepEqual(plugin.policy, { installation: 'AVAILABLE', authentication: 'ON_INSTALL' });
  assert.equal(plugin.category, 'Productivity');
});

