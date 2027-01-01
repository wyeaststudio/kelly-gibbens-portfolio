export type StepperValues = {
  displayName: string;
  organization: string;
  density: '' | 'Compact' | 'Comfortable';
};

export type StepperField = keyof StepperValues;
export type StepperError = { field: StepperField; message: string; step: number };

export function validateStep(step: number, values: StepperValues): StepperError | null {
  if (step === 0 && !values.displayName.trim()) {
    return { field: 'displayName', message: 'Enter a display name.', step };
  }
  if (step === 1 && !values.organization.trim()) {
    return { field: 'organization', message: 'Enter an organization name.', step };
  }
  if (step === 2 && !values.density) {
    return { field: 'density', message: 'Choose an interface density.', step };
  }
  return null;
}

export function validateAllSteps(values: StepperValues): StepperError | null {
  for (let step = 0; step < 3; step += 1) {
    const error = validateStep(step, values);
    if (error) return error;
  }
  return null;
}
