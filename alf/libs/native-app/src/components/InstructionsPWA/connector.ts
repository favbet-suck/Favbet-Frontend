import { FC } from 'react';
import { getThemesComponent } from '@namespace/themes';
import { type InstructionsPWAProps } from './InstructionsPWA';

export const InstructionsPWA: FC<InstructionsPWAProps> | null =
  getThemesComponent(() => null, 'InstructionsPWA');
