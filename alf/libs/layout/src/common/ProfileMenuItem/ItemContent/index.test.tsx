import { render, screen } from '@testing-library/react';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import { useLimits } from '@namespace/responsible-gambling/src/hooks/useLimits';
import { useGetImage } from '@namespace/themes';
import { useUserStore } from '@namespace/user/src/store';
import ItemContent from './index';

type Item = {
  image: string;
  imageDark: string;
  title: string;
  subTitle?: string;
  countable: boolean;
  counterName: string;
  tagId: string;
};

const defaultItem: Item = {
  image: 'img.png',
  imageDark: 'img-dark.png',
  title: 'TitleKey',
  subTitle: 'SubTitleKey',
  countable: true,
  counterName: 'cnt',
  tagId: 'tag1'
};

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({ t: (key: string) => key })
}));

jest.mock('@namespace/cms', () => {
  const actual = jest.requireActual('@namespace/cms');
  return {
    ...actual,
    useOtherSettings: jest.fn()
  };
});

jest.mock('@namespace/responsible-gambling/src/hooks/useLimits', () => ({
  __esModule: true,
  useLimits: jest.fn(),
  default: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  useGetImage: jest.fn(),
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  themesStoreActions: {
    SET_COLOR_SCHEME: jest.fn()
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getPartnerComponent: jest.fn((Component, _componentName) => Component),
  getThemesComponent: jest.fn(),
  getThemesHook: jest.fn((defaultHook) => defaultHook)
}));

const mockUseOtherSettings = useOtherSettings as jest.Mock;
const mockUseLimits = useLimits as jest.Mock;
const mockUseGetImage = useGetImage as jest.Mock;

const settingsValue = {
  menuTags: {
    tag1: { tagBackground: 'blue', tagId: 'TagTitle' }
  }
};

const renderWithProviders = (item: Item) =>
  render(
    <SiteSettingsContext.Provider value={[settingsValue]}>
      <ItemContent item={item} menuType="main" data-role="item" />
    </SiteSettingsContext.Provider>
  );

describe('ItemContent', () => {
  beforeEach(() => {
    useUserStore.setState({ counters: { cnt: 3 } });
    mockUseOtherSettings.mockReturnValue({ isShowSelfExcludedBlock: false });
    mockUseGetImage.mockReturnValue(
      (img: string, drk: string) => `${img}|${drk}`
    );
    mockUseLimits.mockReturnValue([[], null, null, true]);
  });

  it('renders counter when countable and counter > 0', () => {
    renderWithProviders(defaultItem);
    const counterEl = screen.getByText('3');
    expect(counterEl).toBeInTheDocument();
  });

  it('renders tag when menuTags contains tagId', () => {
    renderWithProviders(defaultItem);
    const tag = screen.getByText('TagTitle');
    expect(tag).toBeInTheDocument();
  });

  it('renders title and subtitle', () => {
    renderWithProviders(defaultItem);
    expect(screen.getByText('TitleKey')).toBeInTheDocument();
    expect(screen.getByText('SubTitleKey')).toBeInTheDocument();
  });

  it('hides counter when self-exclusion active', () => {
    mockUseOtherSettings.mockReturnValue({ isShowSelfExcludedBlock: true });
    mockUseLimits.mockReturnValue([[{ foo: 'x' }], null, null, true]);
    renderWithProviders(defaultItem);
    expect(screen.queryByText('3')).toBeNull();
  });

  it('does not render subtitle if subTitle is missing', () => {
    const itemNoSubtitle = { ...defaultItem, subTitle: undefined };
    renderWithProviders(itemNoSubtitle);
    expect(screen.queryByTestId('item-subtitle')).toBeNull();
  });
});
