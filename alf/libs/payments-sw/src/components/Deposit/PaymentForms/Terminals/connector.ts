import { getThemesComponent } from '@namespace/themes';
import { TerminalsForm as DefaultTerminalsForm } from './index';

export const TerminalsForm = getThemesComponent(
  DefaultTerminalsForm,
  'TerminalsForm'
);
