import { render } from '@testing-library/react';
import { EmptyBonusList } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children }) => <div>{children}</div>,
  Button: ({ children, ...props }) => <div {...props}>{children}</div>,
  AText: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/icons2', () => ({
  Image: ({ children, ...props }) => (
    <div data-testid="image" {...props}>
      {children}
    </div>
  ),
  Icon: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({ promotions: '/promotions' })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(() => ({ push: jest.fn() }))
}));

jest.mock('../HistoryButton', () => ({
  HistoryButton: ({ title }) => <div data-testid="history-button">{title}</div>
}));

describe('libs/bonuses/components/EmptyBonusList', () => {
  it('Renders HistoryButton when isHistory is false', () => {
    const { getByTestId, getByText } = render(
      <EmptyBonusList isHistory={false} />
    );

    expect(getByText('web.bonuses.nobonus.1')).toBeInTheDocument();
    expect(getByText('web.bonuses.nobonus.2')).toBeInTheDocument();
    expect(getByText('web.bonuses.nobonus.button')).toBeInTheDocument();
    expect(getByTestId('history-button')).toBeInTheDocument();
  });

  it('Does not render HistoryButton when isHistory is true', () => {
    const { queryByTestId, getByText, queryByText } = render(
      <EmptyBonusList isHistory={true} />
    );

    expect(getByText('web.bonuses.history.nobonus.1')).toBeInTheDocument();
    expect(getByText('web.bonuses.history.nobonus.2')).toBeInTheDocument();
    expect(getByText('web.bonuses.history.nobonus.button')).toBeInTheDocument();

    expect(queryByText('web.bonuses.nobonus.1')).not.toBeInTheDocument();
    expect(queryByText('web.bonuses.nobonus.2')).not.toBeInTheDocument();
    expect(queryByText('web.bonuses.nobonus.button')).not.toBeInTheDocument();
    expect(queryByTestId('history-button')).not.toBeInTheDocument();
  });
});
