import { render, screen } from '@testing-library/react';
import SettingsComponentsList from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn(),
  TimeZoneSwitcher: () => <div>TimeZoneSwitcher</div>,
  CoefTypeSwitcher: () => <div>CoefTypeSwitcher</div>
}));

jest.mock('@namespace/user', () => ({
  useSetLineView: jest.fn()
}));

jest.mock('../Language/LanguageSelect', () => ({
  __esModule: true,
  default: () => <div>LanguageSelect</div>
}));

jest.mock('../SettingsLineView', () => ({
  SettingsLineView: () => <div>SettingsLineView</div>
}));

jest.mock('../SettingsSchemeSwitcher', () => ({
  __esModule: true,
  default: () => <div>SettingsSchemeSwitcher</div>
}));

describe('SettingsComponentsList', () => {
  it('renders all components when all config flags are true', () => {
    render(
      <SettingsComponentsList
        config={{
          isShowLanguage: true,
          isShowLineView: true,
          isShowOdds: true,
          isShowThemes: true,
          isShowTimeZone: true,
          isCustomLanguageSelect: false
        }}
        languageSelectSize="s"
        schemeSwitcherIconSize="m"
      />
    );

    expect(screen.getByText('web.settings.language.title')).toBeInTheDocument();
    expect(screen.getByText('LanguageSelect')).toBeInTheDocument();

    expect(screen.getByText('web.settings.theme.title')).toBeInTheDocument();
    expect(screen.getByText('SettingsSchemeSwitcher')).toBeInTheDocument();

    expect(screen.getByText('web.settings.timezone.title')).toBeInTheDocument();
    expect(screen.getByText('TimeZoneSwitcher')).toBeInTheDocument();

    expect(
      screen.getByText('web.settings.coefficients.title')
    ).toBeInTheDocument();
    expect(screen.getByText('CoefTypeSwitcher')).toBeInTheDocument();

    expect(
      screen.getByText('web.settings.lineview.title.mobile')
    ).toBeInTheDocument();
    expect(screen.getByText('SettingsLineView')).toBeInTheDocument();
  });

  it('renders nothing if all flags are false', () => {
    const { container } = render(
      <SettingsComponentsList
        config={{
          isShowLanguage: false,
          isShowLineView: false,
          isShowOdds: false,
          isShowThemes: false,
          isShowTimeZone: false,
          isCustomLanguageSelect: false
        }}
        languageSelectSize="s"
        schemeSwitcherIconSize="m"
      />
    );

    expect(container.firstChild).toBeEmptyDOMElement();
  });

  it('conditionally renders each section based on config', () => {
    render(
      <SettingsComponentsList
        config={{
          isShowLanguage: true,
          isShowLineView: false,
          isShowOdds: false,
          isShowThemes: false,
          isShowTimeZone: false,
          isCustomLanguageSelect: true
        }}
        languageSelectSize="s"
        schemeSwitcherIconSize="m"
      />
    );

    expect(screen.getByText('web.settings.language.title')).toBeInTheDocument();
    expect(screen.queryByText('SettingsLineView')).not.toBeInTheDocument();
    expect(screen.queryByText('CoefTypeSwitcher')).not.toBeInTheDocument();
    expect(screen.queryByText('TimeZoneSwitcher')).not.toBeInTheDocument();
    expect(
      screen.queryByText('SettingsSchemeSwitcher')
    ).not.toBeInTheDocument();
  });
});
