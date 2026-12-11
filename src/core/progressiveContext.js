/**
 * Progressive disclosure for injected skill context.
 *
 * The Agent Skills spec (agentskills.io/specification) loads a skill in three
 * stages: metadata at startup (~100 tokens), the full SKILL.md body only when
 * the skill is *activated*, and referenced files on demand. ContextRig used to
 * paste every selected skill's full body into CLAUDE.md, which is the eager
 * version of that — 56 skills came to ~37k tokens of always-on context.
 *
 * This module keeps the injected block to one pointer line per skill and leaves
 * the full guide in `rigtools/<id>/SKILL.md`, which the agent reads when it
 * actually picks the skill up.
 */

/** Skill bodies normalised to a single line, long enough to be a real summary. */
const SUMMARY_MAX = 300;

/**
 * Collapses a skill body to a short, single-line summary.
 * Prefers the description; falls back to the first sentence that is not a heading.
 * @param {string} text
 * @param {number} [max]
 * @returns {string}
 */
export function summariseInstructions(text, max = SUMMARY_MAX) {
  const clean = String(text || '')
    .replace(/^---[\s\S]*?---\s*/, '')      // stray frontmatter
    .replace(/^#{1,6}\s+.*$/gm, ' ')        // headings carry no instructions
    .replace(/```[\s\S]*?```/g, ' ')        // code blocks are not a summary
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  // Prefer a sentence boundary so the line does not stop mid-word.
  const lastStop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; '));
  return (lastStop > max * 0.5 ? cut.slice(0, lastStop) : cut.trimEnd()) + '…';
}

/**
 * Builds the injected block for one skill.
 *
 * @param {Object} skill  resolved skill (settings already applied)
 * @param {{ fullBody?: boolean }} [opts]  fullBody forces the old eager behaviour
 * for a skill the user pinned open.
 * @returns {{ name: string, description: string, summary: string, guidePath: string|null, body: string|null }}
 */
export function describeSkillForInjection(skill, opts = {}) {
  const id = skill.id;
  const guidePath = `rigtools/${id}/SKILL.md`;
  const hasFile = Array.isArray(skill.files_to_copy)
    && skill.files_to_copy.some((f) => String(f.destination || '').endsWith(`/${id}/SKILL.md`));

  const description = String(skill.description || '').trim();
  const body = String(skill.ai_instructions || '').trim();
  // If the description already carries the "when to use" trigger, the body adds
  // little at startup cost; keep the pointer only.
  const summary = summariseInstructions(description || body);

  return {
    name: skill.name,
    description,
    summary,
    guidePath: hasFile ? guidePath : null,
    body: opts.fullBody ? body : null
  };
}

/**
 * Rough character count the injected block will cost for a set of skills.
 * Used by the console's payload warning.
 * @param {Array<Object>} skills
 * @returns {number}
 */
export function estimateInjectedChars(skills) {
  let total = 0;
  for (const s of skills || []) {
    const d = describeSkillForInjection(s);
    total += d.name.length + d.description.length + d.summary.length + 120;
  }
  return total;
}
