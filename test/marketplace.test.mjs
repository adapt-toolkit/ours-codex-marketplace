import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

test('marketplace exposes the policy-complete core ours npm plugin', () => {
  const value = JSON.parse(readFileSync(join(root, '.agents/plugins/marketplace.json'), 'utf8'));
  assert.equal(value.name, 'ours-codex-marketplace');
  assert.equal(value.interface.displayName, 'ours.network for Codex');
  assert.equal(new Set(value.plugins.map((plugin) => plugin.name)).size, value.plugins.length);
  assert.deepEqual(value.plugins.map((plugin) => plugin.name), ['ours']);
  const packages = new Map([
    ['ours', { package: '@ours.network/codex', version: '0.17.0' }],
  ]);
  for (const plugin of value.plugins) {
    const expected = packages.get(plugin.name);
    assert.deepEqual(plugin.source, {
      source: 'npm', package: expected.package, version: expected.version, registry: 'https://registry.npmjs.org',
    });
    assert.match(plugin.source.version, /^\d+\.\d+\.\d+$/, 'marketplace packages must use an exact published version');
    assert.deepEqual(plugin.policy, { installation: 'AVAILABLE', authentication: 'ON_INSTALL' });
    assert.equal(plugin.category, 'Productivity');
  }
});
