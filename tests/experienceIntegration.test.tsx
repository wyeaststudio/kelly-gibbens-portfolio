import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import ExperienceTimeline from '../components/experience/ExperienceTimeline';
import PrintResume from '../components/experience/PrintResume';
import SkillMatrix from '../components/experience/SkillMatrix';
import {
  experienceFilters,
  formatExperienceDates,
  formatExperienceStatus,
  getExperienceGroups,
} from '../components/experience/experienceData';
import { experience } from '../content/data/portfolio';

test('experience filters preserve role categories and the compact earlier group', () => {
  const allGroups = getExperienceGroups('All');
  const interactionGroups = getExperienceGroups('Interaction & Micro-UX');
  const allEntries = allGroups.flatMap((group) => group.entries);

  assert.deepEqual(experienceFilters, [
    'All',
    'Interaction & Micro-UX',
    'Systems & A11y',
    'Architecture',
  ]);
  assert.equal(allEntries.length, 7);
  assert.equal(allGroups.at(-1)?.title, 'Earlier Experience (2015–2019)');
  assert.ok(
    interactionGroups
      .flatMap((group) => group.entries)
      .every((entry) => entry.categories.includes('Interaction & Micro-UX')),
  );
});

test('experience dates use month precision and label a current role as present', () => {
  assert.equal(formatExperienceDates(experience[1]), 'Mar 2024–May 2026');
  assert.equal(formatExperienceDates(experience[0]), 'Jun 2026–Present');
});

test('filter status distinguishes disciplines with the same result count', () => {
  const interactionCount = getExperienceGroups('Interaction & Micro-UX')
    .reduce((count, group) => count + group.entries.length, 0);
  const architectureCount = getExperienceGroups('Architecture')
    .reduce((count, group) => count + group.entries.length, 0);

  assert.equal(interactionCount, 4);
  assert.equal(architectureCount, 4);
  assert.notEqual(
    formatExperienceStatus('Interaction & Micro-UX', interactionCount),
    formatExperienceStatus('Architecture', architectureCount),
  );
});

test('timeline exposes discipline filters and links to the supplied PDF', () => {
  const html = renderToStaticMarkup(<ExperienceTimeline />);

  assert.match(
    html,
    /aria-pressed="true"[^>]*>All<span aria-hidden="true">✓<\/span><\/button>/,
  );
  assert.match(
    html,
    /role="status" aria-live="polite">All disciplines: 7 roles shown\.<\/p>/,
  );
  assert.match(html, /Interaction &amp; Micro-UX/);
  assert.match(html, /href="\/Kelly_Gibbens_Resume\.pdf" download/);
  assert.match(html, /Wy&#x27;?e?ast|Wy['’]east/);
  assert.match(html, /Earlier Experience \(2015–2019\)/);
});

test('skills matrix and print resume render the same approved portfolio records', () => {
  const skillsHtml = renderToStaticMarkup(<SkillMatrix />);
  const printHtml = renderToStaticMarkup(<PrintResume />);

  assert.match(skillsHtml, /Design systems &amp; prototyping/);
  assert.match(skillsHtml, /Front-end engineering/);
  assert.match(printHtml, /gibbenskd@gmail\.com/);
  assert.match(printHtml, /Kelly Gibbens/);
  assert.match(printHtml, /Nike/);
  assert.match(printHtml, /Redfuse Communications/);
  assert.match(printHtml, /AI-assisted prototyping/);
});
