import { getThemesComponent } from '@namespace/themes';
import { DefaultErrorPage as OverlayErrorPage } from './OverlayErrorPage';

export const ErrorPage = getThemesComponent(OverlayErrorPage, 'ErrorPage');
