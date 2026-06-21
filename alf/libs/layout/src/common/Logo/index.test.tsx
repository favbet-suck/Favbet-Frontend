import React, { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { useConfig } from '@namespace/cms';
import { Logo } from './index';

jest.mock('./common/LogoComponent', () => () => (
  <img src="/minio/logos/logo.svg" alt="" />
));

jest.mock('react-router', () => ({
  useLocation: jest.fn(() => ({ pathname: '/' }))
}));

jest.mock('@namespace/i18n', () => ({
  LocalizedLink: ({ children }: { children: ReactElement }) => (
    <div>{children}</div>
  ),
  useI18n: () => ({ t: (k: string) => k, language: 'en' })
}));

jest.mock('@namespace/cms', () => ({
  PageContext: 'PageContext',
  SiteSettingsContext: 'SiteSettingsContext',
  useConfig: jest.fn(),
  useSiteSettings: jest.fn().mockReturnValue({ otherSettings: {} }),
  useOtherSettings: jest.fn().mockReturnValue({}),
  useGeneralRoutes: jest.fn().mockReturnValue({
    home: '/casino',
    lobby: '/',
    logoLinkForUserWithNavMenu: '/sports'
  })
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [{}, {}])
}));

describe('LanguageSelect', () => {
  it('render Language select', () => {
    (useConfig as jest.Mock).mockReturnValue({
      config: {
        siteLogo: '/minio/logos/logo.svg',
        siteLogoSecondary: '/minio/logos/logoSecondary.svg'
      }
    });

    const { container } = render(<Logo id="test" />);

    expect(container).toMatchSnapshot();
  });
});
