import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initialTactileState, tactileReducer } from '../components/patterns/tactileState';

test('instant and error modes produce their respective results and permit retry', () => {
  const success = tactileReducer(initialTactileState, { type: 'start' });
  assert.equal(success.status, 'success');

  const errorMode = tactileReducer(success, { type: 'select-mode', mode: 'error' });
  const error = tactileReducer(errorMode, { type: 'start' });
  assert.equal(error.status, 'error');

  const retryMode = tactileReducer(error, { type: 'select-mode', mode: 'instant' });
  assert.equal(tactileReducer(retryMode, { type: 'start' }).status, 'success');
});

test('pending rejects repeat actions and mode changes until it finishes', () => {
  const delayed = tactileReducer(initialTactileState, { type: 'select-mode', mode: 'delayed' });
  const pending = tactileReducer(delayed, { type: 'start' });
  assert.equal(pending.status, 'pending');
  assert.equal(tactileReducer(pending, { type: 'start' }), pending);
  assert.equal(tactileReducer(pending, { type: 'select-mode', mode: 'error' }), pending);
  assert.equal(tactileReducer(pending, { type: 'finish' }).status, 'success');
  assert.equal(tactileReducer(initialTactileState, { type: 'finish' }), initialTactileState);
});
