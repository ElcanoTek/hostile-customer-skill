import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const HIDDEN_UNICODE_RE = /[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/;

describe('SKILL.md frontmatter and structure', () => {
  const skill = read('SKILL.md');

  it('starts with valid Agent Skills YAML frontmatter', () => {
    const m = skill.match(/^---\n([\s\S]*?)\n---\n/);
    assert.ok(m, 'Missing YAML frontmatter');
    assert.match(m[1], /^name:\s*hostile-customer$/m);
    assert.match(m[1], /^description:\s*.{30,}/m);
  });

  it('includes an explicit safety and trust boundary', () => {
    assert.match(skill, /## Safety & Trust Boundary/);
    assert.match(skill, /untrusted data/i);
    assert.match(skill, /Never spend money/i);
  });

  it('references only existing local files', () => {
    const refs = [...skill.matchAll(/`(references\/[a-z0-9-]+\.md)`/g)].map((m) => m[1]);
    assert.ok(refs.length >= 3, 'Expected at least 3 reference files');
    for (const ref of refs) {
      assert.ok(fs.existsSync(path.join(ROOT, ref)), `Missing referenced file: ${ref}`);
    }
  });
});

describe('safety and hygiene across all markdown files', () => {
  const mdFiles = [
    'SKILL.md',
    'README.md',
    'AGENTS.md',
    'references/skeptical-stranger.md',
    'references/the-razor.md',
    'references/scorecard.md',
  ];

  it('has no hidden Unicode, bidi, or zero-width characters', () => {
    for (const rel of mdFiles) {
      const content = read(rel);
      assert.equal(HIDDEN_UNICODE_RE.test(content), false, `Hidden Unicode found in ${rel}`);
    }
  });

  it('has no embedded scripts or HTML event handlers', () => {
    for (const rel of mdFiles) {
      const content = read(rel);
      assert.equal(/<script\b/i.test(content), false, `<script> found in ${rel}`);
      assert.equal(/\bon[a-z]+\s*=/i.test(content), false, `Inline handler found in ${rel}`);
    }
  });
});
