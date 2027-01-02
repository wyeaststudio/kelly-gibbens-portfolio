import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  filterUsers,
  sortUsers,
  type MockUser,
} from '../components/patterns/multiFilterData';

const load = createRequire(__filename);
load.extensions['.css'] = (module) => {
  module.exports = {};
};
const MultiFilterCombobox: typeof import('../components/patterns/MultiFilterCombobox').default =
  load('../components/patterns/MultiFilterCombobox').default;

const users: readonly MockUser[] = [
  { id: '1', name: 'Alex Vale', role: 'Designer', status: 'Online' },
  { id: '2', name: 'Sam Vale', role: 'Engineer', status: 'Offline' },
  { id: '3', name: 'Jordan Wu', role: 'Engineer', status: 'Online' },
  { id: '4', name: 'Rae Wu', role: 'Researcher', status: 'Online' },
];

test('name search is case-insensitive and combines with role and status filters', () => {
  const result = filterUsers(users, ' VALE ', ['role-designer', 'status-online']);
  assert.deepEqual(result.map((user) => user.id), ['1']);
  assert.deepEqual(filterUsers(users, 'missing', []), []);
});

test('filters match any selected value within each category', () => {
  const result = filterUsers(
    users,
    '',
    ['role-designer', 'role-engineer', 'status-online'],
  );
  assert.deepEqual(result.map((user) => user.id), ['1', '3']);
  assert.deepEqual(filterUsers(users, '', []).map((user) => user.id), ['1', '2', '3', '4']);
});

test('sorting reverses by direction, keeps ties stable, and can restore the original order', () => {
  const ids = (result: readonly MockUser[]) => result.map((user) => user.id);

  assert.deepEqual(ids(sortUsers(users, { column: 'name', direction: 'ascending' })), ['1', '3', '4', '2']);
  assert.deepEqual(ids(sortUsers(users, { column: 'role', direction: 'descending' })), ['4', '2', '3', '1']);
  assert.deepEqual(ids(sortUsers(users, null)), ['1', '2', '3', '4']);
  assert.deepEqual(ids(users), ['1', '2', '3', '4']);
});

test('multiple instances have distinct input and density group identifiers', () => {
  const html = renderToStaticMarkup(
    <>
      <MultiFilterCombobox />
      <MultiFilterCombobox />
    </>,
  );
  const searchIds = [...html.matchAll(/id="([^"]+-search)"/g)].map((match) => match[1]);
  const densityNames = [...html.matchAll(/name="([^"]+-density)"/g)].map((match) => match[1]);

  assert.equal(new Set(searchIds).size, 2);
  assert.equal(new Set(densityNames).size, 2);
  assert.match(html, /<caption[^>]*>Sample users<\/caption>/);
});

test('closed filter lists are hidden and inert for each instance', () => {
  const html = renderToStaticMarkup(<><MultiFilterCombobox /><MultiFilterCombobox /></>);

  assert.equal((html.match(/aria-expanded="false"/g) ?? []).length, 2);
  assert.equal((html.match(/aria-hidden="true" inert="" data-open="false"/g) ?? []).length, 2);
});
