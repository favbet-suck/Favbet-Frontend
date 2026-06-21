import { TabState } from '../types';

export type HeaderProps = {
  'data-role'?: string;
  isShowScoreboard?: boolean;
  expandVideo?: () => void;
  isShowVideo?: boolean;
  isVideoFree?: boolean;
  eventId?: string;
  backTitle?: string;
  isShowBackHeader?: boolean;
  tabState?: TabState;
  setTabState?: (tabState: TabState) => void;
};

export type HeaderLayoutProps = HeaderProps & { isDesktop?: boolean };
