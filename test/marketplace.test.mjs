import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

test('marketplace exposes policy-complete ours and fleet npm plugins', () => {
  const value = JSON.parse(readFileSync(join(root, '.agents/plugins/marketplace.json'), 'utf8'));
  assert.equal(value.name, 'ours-codex-marketplace');
  assert.equal(value.interface.displayName, 'ours.network for Codex');
  assert.equal(new Set(value.plugins.map((plugin) => plugin.name)).size, value.plugins.length);
  assert.deepEqual(value.plugins.map((plugin) => plugin.name), ['ours', 'ours-fleet']);
  const packages = new Map([
    ['ours', '@ours.network/codex'],
    ['ours-fleet', '@ours.network/fleet-codex'],
  ]);
  for (const plugin of value.plugins) {
    assert.deepEqual(plugin.source, {
      source: 'npm', package: packages.get(plugin.name), version: 'latest', registry: 'https://registry.npmjs.org',
    });
    assert.deepEqual(plugin.policy, { installation: 'AVAILABLE', authentication: 'ON_INSTALL' });
    assert.equal(plugin.category, 'Productivity');
  }
});
