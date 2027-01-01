import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateAllSteps, validateStep, type StepperValues } from '../components/patterns/stepperData';

test('required fields reject empty and whitespace-only answers in step order', () => {
  const values: StepperValues = { displayName: '  ', organization: '', density: '' };
  assert.equal(validateAllSteps(values)?.field, 'displayName');
  values.displayName = 'Alex';
  assert.equal(validateAllSteps(values)?.field, 'organization');
  values.organization = 'Example';
  assert.equal(validateAllSteps(values)?.field, 'density');
  values.density = 'Compact';
  assert.equal(validateAllSteps(values), null);
});

test('revalidating an edited step catches a newly invalid answer', () => {
  const values: StepperValues = { displayName: 'Alex', organization: ' ', density: 'Comfortable' };
  assert.equal(validateStep(0, values), null);
  assert.equal(validateStep(1, values)?.field, 'organization');
  assert.equal(validateStep(2, values), null);
});
