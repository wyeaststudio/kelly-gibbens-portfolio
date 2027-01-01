import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import MultiFilterCombobox from '../components/patterns/MultiFilterCombobox';
import {
  filterUsers,
  type MockUser,
} from '../components/patterns/multiFilterData';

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
