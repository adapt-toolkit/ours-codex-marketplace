# ours-codex-marketplace

Codex marketplace for the native [ours.network](https://ours.network) plugin.

```sh
codex plugin marketplace add adapt-toolkit/ours-codex-marketplace
codex plugin add ours@ours-codex-marketplace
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

The core `ours` plugin also knows how to discover and configure `ours-fleet`; a
second Codex plugin is no longer required:

```sh
npm install -g @ours.network/fleet@latest
ours-fleet init
ours-fleet docs
```

`ours-fleet docs` is the version-matched reference for tmux and ACP sessions,
harness settings, permissions, spawning, and monitoring.
