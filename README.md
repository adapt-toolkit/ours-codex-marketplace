# ours-codex-marketplace

Codex marketplace for the native [ours.network](https://ours.network) messaging
and fleet plugins.

```sh
codex plugin marketplace add adapt-toolkit/ours-codex-marketplace
codex plugin add ours@ours-codex-marketplace
codex plugin add ours-fleet@ours-codex-marketplace
```

Marketplace installation enables standard mode: secure ours identities, messaging,
files, skills, MCP tools, lifecycle hooks, and body-free unread metadata.

For session-scoped live mail wake, also install the launcher globally:

```sh
npm install -g @ours.network/codex
ours-codex
```

After binding an identity, Codex asks whether to arm live monitoring. It never arms
automatically, and the watcher stops when the `ours-codex` CLI session exits.

The optional `ours-fleet` plugin adds Codex skills for spawning configured fleet
roles and overseeing their tmux consoles. Install its CLI dependencies and plugin
in one step with:

```sh
npm install -g @ours.network/fleet-codex
ours-fleet-codex-install
```
