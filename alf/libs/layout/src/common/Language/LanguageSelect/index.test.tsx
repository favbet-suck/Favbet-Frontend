import React from 'react';
import { render } from '@testing-library/react';
import { useConfig } from '@namespace/cms';
import { FlagProps } from '../types';
import LanguageSelect from './index';

jest.mock('@namespace/device', () => ({
  useDeviceStore: () => ({ isDesktop: true })
}));

jest.mock('@namespace/themes', () => ({
  getThemesComponent:
    (Component: React.ComponentType<unknown>) => (props: FlagProps) => (
      <Component {...props} />
    ),
  useGetThemeImages: jest.fn(),
  COLOR_SCHEME: 'primary',
  useGetThemeConfig: jest.fn().mockReturnValue({}),
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getPartnerComponent: jest.fn((Component, _componentName) => Component)
}));

jest.mock('@namespace/icons2', () => ({
  Flag: ({ iso }: FlagProps) => <div data-testid={`flag-${iso}`} />
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({ t: (k: string) => k, language: 'en' }),
  transformLangToISO: (name: string) => `${name}-ISO`,
  useChangeLanguage: () => [jest.fn().mockResolvedValue(undefined)]
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: 'SiteSettingsContext',
  useConfig: jest.fn(),
  useSiteSettings: jest.fn().mockReturnValue({ otherSettings: {} }),
  useOtherSettings: jest.fn().mockReturnValue({
    languageConfig: {
      showDropdownIconWhenOnlyOneOption: true,
      disableDropdownWhenOnlyOneOption: true
    }
  })
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [
    {
      settings: {}
    },
    {}
  ])
}));

describe('LanguageSelect', () => {
  it('render Language select', () => {
    (useConfig as jest.Mock).mockReturnValue({
      config: { enableRuFlag: true, showFlagIcons: true }
    });

    const { container } = render(
      <LanguageSelect id="id" title="withIcons" arrowSize="xs" selectSize="s" />
    );

    expect(container).toMatchSnapshot();
  });

  it('disable showFlagIcons from config', () => {
    (useConfig as jest.Mock).mockReturnValue({
      config: { enableRuFlag: true, showFlagIcons: false }
    });

    const { container } = render(
      <LanguageSelect id="id" title="languages" arrowSize="xs" selectSize="s" />
    );

    expect(container).toMatchSnapshot();
  });
});
