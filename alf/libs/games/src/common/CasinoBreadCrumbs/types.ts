import { CasinoTypeUnion } from '../../types';

export type CustomCrumb = {
  path?: string;
  label: string;
};

export type CasinoBreadCrumbsProps = {
  casinoType: CasinoTypeUnion;
  customCrumbs?: CustomCrumb[];
};
