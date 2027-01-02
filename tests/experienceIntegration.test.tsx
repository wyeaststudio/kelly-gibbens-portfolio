import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import ExperienceTimeline from '../components/experience/ExperienceTimeline';
import PrintResume from '../components/experience/PrintResume';
import SkillMatrix from '../components/experience/SkillMatrix';
import {
  experienceFilters,
  formatExperienceDates,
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

test('timeline exposes discipline filters and links to the supplied PDF', () => {
  const html = renderToStaticMarkup(<ExperienceTimeline />);

  assert.match(html, /aria-pressed="true"[^>]*>All<\/button>/);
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
