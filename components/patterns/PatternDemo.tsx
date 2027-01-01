import type { ReactNode } from 'react';
import DensitySwitcher from '../bento/DensitySwitcher';
import ScrollDataOverlay from '../bento/ScrollDataOverlay';
import TokenInspector from '../bento/TokenInspector';
import type { PatternComponentKey } from '../../content/data/portfolio';
import DirectionalStepper from './DirectionalStepper';
import MultiFilterCombobox from './MultiFilterCombobox';
import TactileStateMachine from './TactileStateMachine';

const demos = {
  combobox: () => <MultiFilterCombobox />,
  'state-machine': () => <TactileStateMachine />,
  stepper: () => <DirectionalStepper />,
  'token-inspector': () => <TokenInspector initialTheme="light" />,
  'density-switcher': () => <DensitySwitcher initialDensity="default" />,
  'scroll-data-overlay': () => <ScrollDataOverlay />,
} satisfies Record<PatternComponentKey, () => ReactNode>;

export default function PatternDemo({ componentKey }: { componentKey: PatternComponentKey }) {
  const Demo = demos[componentKey];
  return <Demo />;
}
