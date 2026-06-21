import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { ExpressDayLink } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({ multipleDay: '' }))
}));

jest.mock('@namespace/themes', () => ({
  useGetThemeIcons: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  AText: ({ children }: { children: ReactNode }) => <span>{children}</span>,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Button: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('@namespace/i18n', () => ({
  LocalizedLink: ({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ),
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) })
}));

describe('libs/bets/ExpressDayLink', () => {
  it('should render ExpressDayLink', () => {
    const { container } = render(<ExpressDayLink />);

    expect(container).toMatchSnapshot();
  });
});
