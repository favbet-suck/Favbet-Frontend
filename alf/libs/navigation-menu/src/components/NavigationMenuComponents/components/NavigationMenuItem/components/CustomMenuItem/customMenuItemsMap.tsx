import { CUSTOM_MENU_ITEMS_NAMES } from '../../../../../../constants';
import { Activities } from './components/Activities';
import { BonusWheel } from './components/BonusWheel';
import { Language } from './components/Language';
import { LiveSport } from './components/LiveSport';
import { LiveSupport } from './components/LiveSupport';
import { Sport } from './components/Sport';
import { SportItem } from './components/Sport/components/SportItem';
import { TopEvents } from './components/Sport/components/TopEvents';

export const CUSTOM_MENU_ITEMS_MAP = {
  [CUSTOM_MENU_ITEMS_NAMES.BonusWheel]: BonusWheel,
  [CUSTOM_MENU_ITEMS_NAMES.Activities]: Activities,
  [CUSTOM_MENU_ITEMS_NAMES.Language]: Language,
  [CUSTOM_MENU_ITEMS_NAMES.LiveSupport]: LiveSupport,
  [CUSTOM_MENU_ITEMS_NAMES.LiveSport]: LiveSport,
  [CUSTOM_MENU_ITEMS_NAMES.Sport]: Sport,
  [CUSTOM_MENU_ITEMS_NAMES.SportItem]: SportItem,
  [CUSTOM_MENU_ITEMS_NAMES.LiveSportItem]: SportItem,
  [CUSTOM_MENU_ITEMS_NAMES.TopEvents]: TopEvents
};
