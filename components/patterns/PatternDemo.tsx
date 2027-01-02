import type { ReactNode } from 'react';
import ScrollDataOverlay from '../bento/ScrollDataOverlay';
import type { PatternComponentKey } from '../../content/data/portfolio';
import DirectionalStepper from './DirectionalStepper';
import MultiFilterCombobox from './MultiFilterCombobox';
import SelectCards from './SelectCards';

const demos = {
  combobox: () => <MultiFilterCombobox />,
  'select-cards': () => <SelectCards />,
  stepper: () => <DirectionalStepper />,
  'scroll-data-overlay': () => <ScrollDataOverlay />,
} satisfies Record<PatternComponentKey, () => ReactNode>;

export default function PatternDemo({ componentKey }: { componentKey: PatternComponentKey }) {
  const Demo = demos[componentKey];
  return <Demo />;
}
