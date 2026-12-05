import fs from 'node:fs/promises';
import path from 'node:path';
import { detectMissingTools, buildToolInstallCommand } from '../core/dependencyInstaller.js';

/**
 * Reports which selected skills need an external tool that is not installed.
 * Kept separate from install so the console can show it on the preview before any
 * files are written.
 */
export async function planTools(skillIds) {
  const { getCatalogAndDeviceSkills } = await import('../core/skillCatalog.js');
  const all = await getCatalogAndDeviceSkills();
  const byId = new Map(all.map((s) => [s.id, s]));
  const picked = skillIds.map((id) => byId.get(id)).filter(Boolean);
  return detectMissingTools(picked).map((m) => ({
    skillId: m.skill.id,
    skillName: m.skill.name,
    binary: m.tool.binary,
    present: m.present,
    manager: m.tool.manager,
    command: buildToolInstallCommand(m.tool),
    note: m.tool.note || ''
  }));
}

/**
 * Runs a declared install command (e.g. figcraft-cli from a release zip).
 * Commands come from the manifest, never from web input.
 */
export async function runInstallCommand(skillId) {
  const { getCatalogAndDeviceSkills } = await import('../core/skillCatalog.js');
  const all = await getCatalogAndDeviceSkills();
  const skill = all.find((s) => s.id === skillId);
  if (!skill) throw new Error('Unknown skill: ' + skillId);
  if (!skill.install_command) throw new Error('This skill declares no install command.');
  return { command: skill.install_command };
}

/** Saves a user-supplied absolute path for a tool (e.g. figcraft-cli.exe). */
export async function saveToolPath({ skillId, toolPath }) {
  if (!skillId || !toolPath) throw new Error('skillId and toolPath are required.');
  const resolved = path.resolve(toolPath);
  const st = await fs.stat(resolved).catch(() => null);
  if (!st || !st.isFile()) throw new Error('Not a file: ' + resolved);
  const file = path.join(process.env.CONTEXTRIG_DEVICE_DIR || path.join(process.env.USERPROFILE || process.env.HOME, '.contextrig'), 'tool-paths.json');
  let data = {};
  try { data = JSON.parse(await fs.readFile(file, 'utf8')); } catch { data = {}; }
  data[skillId] = resolved;
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(data, null, 2) + '\n', 'utf8');
  return { skillId, path: resolved };
}
