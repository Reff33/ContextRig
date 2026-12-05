<div align="center">

<img src="assets/image/ContextRig%20Icon.png" alt="ContextRig Icon" width="128" />

# ContextRig

**Project-scoped context, tool & skill provisioner for AI coding agents.**<br>
Rig any repository with tailored AI rules, executable scripts, dependencies, `.gitignore` rules, and cloud-synced updates across Claude Code, Cursor, OpenCode, GitHub Copilot, and ChatGPT — without context bloat or overwriting your custom rules.

[![Version](https://img.shields.io/badge/version-0.4.8%20beta-f39c12?style=flat-square)](package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-3fa34d?style=flat-square)](README.md)
[![Agents](https://img.shields.io/badge/agents-5%20AI%20Profiles-8a2be2?style=flat-square)](#supported-ai-agent-profiles)
[![Cloud Sync](https://img.shields.io/badge/sync-ETag%20304%20%2B%20SHA--256-00c853?style=flat-square)](#cloud-sync--project-registry)
[![Works with](https://img.shields.io/badge/works%20with-Claude%20Code%20%C2%B7%20Cursor%20%C2%B7%20OpenCode%20%C2%B7%20Copilot-7a5af5?style=flat-square)](#quick-start)

[Why](#why) · [Supported agents](#supported-ai-agent-profiles) · [Skills library](#curated-skills-library) · [Workflow](#recommended-workflow) · [Quick start](#quick-start) · [Web console](#web-console) · [Cloud sync](#cloud-sync--project-registry) · [Layout](#repository-layout) · [FAQ](#faq)

</div>

---

## Why

Global AI skill folders dump every tool into every repository, bloating context windows and confusing models with irrelevant instructions. Manual per-repo setup, on the other hand, leaves scripts stale and rules inconsistent across projects.

**ContextRig** keeps skills **strictly project-scoped** while making cross-project management effortless via a global project registry (`~/.contextrig/projects.json`), Smart Merge, and conditional GitHub sync.

| Manual or Global Setup | ContextRig CLI |
|---|---|
| Global skill dumps bloat every project's prompt | **Project-Scoped Injection** — equip only what each repo needs |
| Copy-pasting `CLAUDE.md` / `.cursorrules` by hand | **5 Native Agent Templates** + Claude `.claude/commands/*.md` |
| Updates wipe hand-written project rules | **Smart Merge** (`mergeMode: 'merge'`) updates skill blocks in-place |
| Retyping folder paths to update every repo | **Global Registry + Sync All / By Skill** (`rig sync --all`) |
| Hitting GitHub API rate limits on every check | **ETag `304` + SHA-256 Hash Guard** + 1-hour TTL cache |

---

## Supported AI Agent Profiles

<details open>
<summary><b>5 agent profiles</b> — generated from modular Handlebars templates</summary>

| Profile | Output File | Template | Extras |
|---|---|---|---|
| **Claude Code** | `CLAUDE.md` | `templates/claude.md.hbs` | Generates `.claude/commands/<name>.md` slash commands |
| **Cursor** | `.cursorrules` | `templates/cursorrules.hbs` | Project-scoped Composer & AI rules |
| **OpenCode** | `AGENTS.md` | `templates/opencode.md.hbs` | Multi-agent specification |
| **GitHub Copilot** | `.github/copilot-instructions.md` | `templates/copilot.md.hbs` | Repository Copilot instructions |
| **ChatGPT** | `CHATGPT.md` | `templates/chatgpt.md.hbs` | Context & guidelines for ChatGPT Projects |

</details>

---

## Curated Skills Library

<details open>
<summary><b>56 catalog skills</b> — scripts, instructions, dependencies & auto-gitignore</summary>

**Video &amp; film (20)** — three.js scene craft, reference-video reverse-engineering, shot planning, stills-to-motion:

| Skill ID | Name | Slash Command | Source | Purpose |
|---|---|---|---|---|
| `threejs-*` ×13 | **three.js set** | `/threejs-<topic>` | CloudAI-X/threejs-skills | animation, geometry, lighting, materials, shaders, postprocessing, loaders, textures, performance, interaction, asset pipeline, fundamentals, react-three-fiber |
| `watch` | **Watch a video** | `/watch` | bradautomates/claude-video | Download a video, extract auto-scaled frames, surface the transcript |
| `rea_video` | **Reverse-engineer a video** | `/rea-video` | JuneYaooo/rea-video | Per-shot breakdown: real footage vs AI vs 3D, overlays, audio, and a remake plan |
| `shot_director` | **Shot Director** | `/shot-director` | AustinZ21/cinematic-skills | Shot lists, camera moves, time-and-space decisions |
| `still_to_film` | **Still to Film** | `/still-to-film` | AustinZ21/cinematic-skills | Turn a still into motion — depth renders, plates, finishing |
| `earshot` | **Earshot** | `/earshot` | Leonxlnx/earshot | Sound design for picture — score and SFX fitted to the cut, loudness checked |
| `real_sound` | **Real Sound** | `/real-sound` | Leonxlnx/earshot | Field-recorded sound for a scene instead of library cues |
| `openverse_sfx` | **Openverse SFX** | `/openverse-sfx` | Varnan-Tech/opendirectory | Licensed, beat-matched soundtrack from Openverse with ffmpeg-verified loudness and auto credits |

**Core (17)** — the skills below ship with ContextRig:

| Skill ID | Name | Slash Command | Injected Assets | Purpose |
|---|---|---|---|---|
| `artcraft` | **ArtCraft Suite (19 Apps)** | `/artcraft` | `rigtools/artcraft/` | Evidence-verified playbooks & automation for EffectCraft (VFX), FilmCraft (NLE), AniCraft, and 16 more creative apps |
| `kinet_rig` | **KinetRig (144–240 FPS)** | `/kinet-rig` | `rigtools/kinet_rig/` | Zero-dependency Ultra-HFR HTML5/GSAP/Three.js motion & video engine with live Web Audio capture |
| `cut_rig` | **CutRig MCP** | `/cut` | `rigtools/cut_rig/` | NLE timeline automation & video editing adapters (CapCut, DaVinci, Premiere Pro, FFmpeg) |
| `ui_ux_pro_max` | **UI/UX Pro Max** | `/ui-ux` | `rigtools/ui_ux_pro_max/` | UI/UX design intelligence, 141 guidelines, 194 palettes, token export & preview generation |
| `archify` | **Archify** | `/archify` | *(Agent skill & rules)* | Interactive HTML architecture diagrams, ERD, sequence, and workflow visualizers |
| `graphify` | **Graphify** | `/graphify` | `rigtools/graphify.py` | Codebase dependency graph (`graphify-out/graph.html`), God Nodes & architectural report |
| `web_fetch` | **Web Fetch** | `/fetch` | `rigtools/web_fetch.mjs` | Zero-dependency URL reader built on Node's own fetch — no npm or pip install, works for every agent profile |
| `playwright` | **Playwright** | `/playwright` | `rigtools/playwright_runner.js` | Headless browser runner for E2E checks, screenshots, and console error inspection |
| `git_workflow` | **Git Workflow** | `/commit`, `/commit-v` | *(System rules & command)* | Enforces Conventional Commits, diff metrics, secret guards, and version contract detection |
| `grill_me` | **Grill Me (Interview Pack)** | `/grill-me` | `rigtools/grill_me/` | Relentless design-tree interview that also builds the glossary and ADRs — packs [mattpocock/skills](https://github.com/mattpocock/skills) `grilling` + `domain-modeling` |
| `diagnosing_bugs` | **Diagnosing Bugs** | `/diagnosing-bugs` | `rigtools/diagnosing_bugs/` | Disciplined bug loop: build a failing feedback loop → minimise → hypothesise → instrument → fix → regression test |
| `tdd` | **TDD** | `/tdd` | `rigtools/tdd/` | Red-green-refactor, one vertical slice at a time, with mocking and test guidance |
| `mp_code_review` | **Two-Axis Code Review** | `/mp-code-review` | `rigtools/mp_code_review/` | Reviews the diff since a fixed point on two axes — repo standards (+ Fowler smell baseline) and spec fidelity |
| `retro` | **Session Retro** | `/retro` | `rigtools/retro/` | Suggests environment improvements after a session — navigation, checks, standards, steering files — most severe first |
| `figcraft_script` | **FigCraft Script-First** | `/figcraft-script` | `rigtools/figcraft_script/` | Plan a FigCraft screen as a JSON command script, run it headless in one undoable batch, then verify with info + PNG |
| `i_have_adhd` | **I Have ADHD** | `/i-have-adhd` | *(System rules & command)* | ADHD-friendly output: next action first, numbered steps, one concrete next step, no preamble |
| `no_ai_slop` | **No AI Slop** | `/no-ai-slop` | *(System rules & command)* | Removes 20+ AI-slop writing patterns while preserving the author's voice |

</details>

> Skill assets are **not** bundled with the npm package. The catalog ships metadata only; the Web Console installs a skill into `~/.contextrig/` when you click **Install**, or automatically on first injection of a selected skill from the CLI.

---

## Recommended Workflow

```mermaid
flowchart LR
  A[Inject<br>Select project, agent & skills] --> B[Smart Merge<br>Preserve hand-written rules]
  B --> C[Auto-Register<br>Save to ~/.contextrig/projects.json]
  C --> D{Update later}
  D --> E[Sync All<br>rig sync --all]
  D --> F[Update by Skill<br>rig sync --skill kinet_rig]
  D --> G[Clean Remove<br>Prune scripts, commands & empty dirs]
```

1. **Inject once per project (`[1] Inject Skills`):** ContextRig detects existing agent files & installed skills, preserves custom rules via Smart Merge, installs `npm`/`pip` dependencies, updates `.gitignore`, and registers the project in `~/.contextrig/projects.json`.
2. **Sync without typing paths (`[2] Sync & Update`):** Run `Sync All Registered Projects`, `Update by Skill` (push to projects or refresh ContextRig's master `scripts/`), or target the current working folder.
3. **Clean uninstall (`[3] Remove Skills`):** Deletes only the removed skill's files, slash commands, optional generated artifacts, and empty subdirectories without touching sibling skills.

---

## Quick Start

#> **Beta (v0.4.8)** — ContextRig is pre-1.0. Expect breaking changes between minor versions while the skill manifest and CLI surface stabilise.

## Installation

```bash
npm install -g contextrig
rig
```

The package is the engine only — `src/`, `templates/`, `skills_catalog.json`, roughly 130 kB unpacked — because skill assets are downloaded on demand. Nothing is written into a project until you install a skill and inject it.

**From source** (if you want the dev branch or to hack on it):

```bash
git clone https://github.com/Reff33/ContextRig.git
cd ContextRig
npm install
npm link          # exposes the `rig` / `contextrig` commands globally
rig
```

Running `rig` opens the interface selector: **Web Console** (`http://localhost:7474`) or **Terminal UI**.

First run flow:

1. Open the **Skills** tab and click **Install** on any card. A confirmation dialog shows the file count and estimated storage before anything is downloaded.
2. Installed skills land in `~/.contextrig/skills_library/` (manifests) and `~/.contextrig/scripts/` (tool files). Remove them with `···` → **Remove from device**; reinstall any time.
3. Go to **Projects → Inject into project**, type a directory, pick the agent profile and skills, then Inject.

### Updating

```bash
rig --update          # git pull --ff-only on the tracked branch, or npm install -g contextrig@latest
```

### Branch channels

`main` carries tagged releases that trigger update notices; `testing` carries unreleased dev commits that do not. Pick whichever this machine should follow:

```bash
rig --channel            # show current branch and how far behind it is
rig --channel testing    # follow dev builds — no release notices
rig --channel main       # follow tagged releases
```

Switching refuses to run with uncommitted changes; commit or `git stash` first. Version bumps are not needed per commit — only when a release is cut on `main`.

If the install predates v0.4.2, its update checker has a 1.5 s timeout and a stale cache that can hide a new release. Update once by hand, then `rig --update` works normally:

```bash
git -C <path-to-contextrig> pull --ff-only
```

### Interactive & Direct CLI Commands

```bash
# Launch interface selector (Web / Terminal UI)
rig

# Open the Web Console directly
rig --web

# Open the Terminal UI directly
rig --tui

# Open Sync Hub (Sync All / Update by Skill / Current Folder / Registered Projects)
rig sync

# Check & update all registered projects in one command
rig sync --all
rig sync --all --yes

# Skill-first update across all projects using a specific skill
rig sync --skill kinet_rig

# Sync a specific folder directly
rig sync ./my-project

# Clean uninstall — strips managed rules from every project, deletes ~/.contextrig
rig --uninstall
rig --uninstall --yes
```

---

## Uninstall

ContextRig can remove itself without leaving rules behind in your projects.

```bash
rig --uninstall          # preview what will be removed, then confirm
rig --uninstall --yes    # non-interactive
npm uninstall -g contextrig
```

What it removes, per registered project:

| Removed | Kept |
|---|---|
| The managed `## Available AI Skills & Tools` block | Every hand-written rule you added |
| Injected `rigtools/` / `tools/` files | Your code and git history |
| Generated slash commands (`.claude/commands/*.md`) | Files you created yourself |
| Skill artifact dirs (`graphify-out/`, `.archify/`, …) | — |
| `.contextrig_cache.json` and orphaned `.mcp.json` entries | — |

It then empties `~/.contextrig/projects.json` and deletes `~/.contextrig/` (installed manifests, scripts, `skill-settings.json`, update cache). The same flow is available in the Web Console under **Settings → Uninstall ContextRig**, which shows a review dialog before anything is deleted.

---

## Web Console

`rig --web` serves a local, single-page console at `http://localhost:7474`. It reads and writes the exact same local state as the CLI — nothing leaves your machine.

| Tab | What you can do |
|---|---|
| **Overview** | KPI cards, health/agent footprint, top adopted skills, recent activity, provisioning matrix |
| **Projects** | Browse, filter and paginate registered projects; inject into any directory; remove skills (real file deletion); import skills from GitHub / skills.sh |
| **Sync & Ops** | Engine health checks, **Sync Now** per project, **Sync All Projects**, copyable CLI commands |
| **Skills** | Catalog with per-skill status (`Not on device` / `On device` / `In projects · uncached` / `Installed`), Install / Update / Remove from device, custom image per skill |
| **Settings** | Accent palettes (5 core + more), per-skill parameters with `DEFAULT` vs `CUSTOM` badges, extra AI instructions, live JSON/Markdown preview |

Also included: `Ctrl/⌘ K` command palette, `Ctrl/⌘ S` to save settings, `[` to collapse the sidebar, and Light/Dark modes that work with every palette.

---

## Cloud Sync & Project Registry

1. **ETag Conditional Requests (`If-None-Match`):** Remote files are checked with ETags so unchanged files return `304 Not Modified` with zero GitHub rate-limit cost.
2. **Local Integrity Guard:** ContextRig tracks SHA-256 hashes in `.contextrig_cache.json`. If a target file was deleted or edited locally, `304` caching is bypassed and the file is cleanly restored.
3. **Remote Preservation + Smart Merge:** Sync writes staged remote files first, then updates `CLAUDE.md` / `.cursorrules` in `merge` mode without copying stale local `scripts/` over fetched updates.
4. **Global Project Registry (`~/.contextrig/projects.json`):** Automatically remembers injected projects, configured agents, and skills, pruning deleted directories automatically during `Sync All`.
5. **GitHub Token Support:** Reads `GITHUB_TOKEN` from your environment or project `.env` to raise GitHub API limits from 60/hr to 5,000/hr.

---

## Repository Layout

```text
ContextRig/
├── assets/
│   └── image/
│       └── ContextRig Icon.png      Project icon
├── src/
│   ├── index.js                     CLI entry point, interactive menu & subcommands
│   ├── config.js                    Paths & supported AI agent profiles
│   ├── core/
│   │   ├── projectSetup.js          Path sanitization & target directory validation
│   │   ├── projectRegistry.js       Global ~/.contextrig/projects.json registry
│   │   ├── agentSelector.js         Agent profile picker with existing detection
│   │   ├── fileInjector.js          Handlebars compiler, Smart Merge & asset copier
│   │   ├── skillManager.js          Skill schema loader & creator
│   │   ├── skillUpdater.js          Installed skill detection, sync & safe removal
│   │   ├── syncEngine.js            ETag/SHA-256 remote sync, Sync All & Skill-First
│   │   ├── skillCatalog.js          On-demand catalog: install/update/remove skills on device
│   │   ├── skillImporter.js         GitHub / skills.sh inspector & validator
│   │   ├── dependencyInstaller.js   Automated npm/pip & custom install_command runner
│   │   └── gitIgnoreManager.js      Automated .gitignore pattern management
│   ├── server/
│   │   ├── webServer.js             Local HTTP console + JSON REST API (port 7474)
│   │   └── console.tpl.html         Single-page console UI (themes, panels, palette)
│   └── utils/
│       ├── logger.js                Formatted console output & banners
│       └── table.js                 Boxed CLI skill table renderer
├── templates/                       Handlebars templates for 5 AI agent profiles
├── skills_catalog.json              Shipped skill index (metadata only, no assets)
├── skills_library/                  Dev-only JSON definitions & remote_url manifests
├── scripts/                         Dev-only master scripts & skill toolkits
└── test_runner.js                   Automated integration test suite
```

Installed skills live in `~/.contextrig/`:

```text
~/.contextrig/
├── projects.json                    Global project registry
├── skill-settings.json              Per-skill parameter overrides & extra AI rules
├── skills_library/*.json            Installed skill manifests
└── scripts/                         Installed skill tool files
```

---

## Testing

```bash
npm test
```

---

## FAQ

<details>
<summary><b>Will syncing overwrite my custom rules in CLAUDE.md or .cursorrules?</b></summary>

No. ContextRig uses Smart Merge (`mergeMode: 'merge'`) during sync so only the matching `### Skill Name` block under `## Available AI Skills & Tools` is updated, while your custom sections and hand-written rules remain untouched.
</details>

<details>
<summary><b>Do I have to type the project folder path every time I update a skill?</b></summary>

No. Projects are auto-registered in `~/.contextrig/projects.json` when you inject or sync once. Afterward you can use **Sync All Registered Projects**, **Update by Skill**, **Sync Current Folder**, or `rig sync --all` from any terminal.
</details>

<details>
<summary><b>How does ContextRig update ContextRig's own local scripts/ library?</b></summary>

Choose **Update by Skill → ContextRig Master Library** (under `[2] Sync` or `[4] Manage Skills Library`) to pull updated skill JSON manifests (`manifest_remote_url`) and remote files into your device library at `~/.contextrig/`.
</details>

<details>
<summary><b>Why is the npm package so small?</b></summary>

Because skill assets are downloaded on demand. `npm install -g contextrig` installs the engine (~130 kB) and `skills_catalog.json`. Nothing is written into your projects until you install a skill and inject it.
</details>

<details>
<summary><b>How do I remove a skill from my machine?</b></summary>

Web Console → **Skills** → `···` → **Remove from device**. This deletes the manifest and tool files from `~/.contextrig/`. Projects that already received the skill are left untouched; reinstall any time with **Install**.
</details>

---

## License

MIT © Reff
