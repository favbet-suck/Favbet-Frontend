import { render } from '@testing-library/react';
import { HistoryButton } from './index';

jest.mock('@namespace/cms', () => ({
  useConfig: jest.fn().mockReturnValue({ config: { isHeaderBackShow: true } }),
  useGeneralRoutes: jest.fn(() => ({
    bonusesV2AllHistory: '/bonuses/history'
  }))
}));

jest.mock('@namespace/i18n', () => ({
  LocalizedLink: ({ children }) => children,
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key, props) => `${key}.${props}`)
  })
}));

jest.mock('@alf/uikit', () => ({
  Button: ({ children, ...props }) => (
    <div data-testid="history-button" {...props}>
      {children}
    </div>
  )
}));

describe('libs/bonuses/components/HistoryButton', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the button with the correct text', () => {
    const mockTitle = 'chinazes';
    const { getByTestId } = render(<HistoryButton title={mockTitle} />);

    expect(getByTestId('history-button')).toHaveTextContent(mockTitle);
  });

  it('correctly passes `buttonProps` to `Button`', () => {
    const { getByTestId } = render(<HistoryButton data-test="custom-attr" />);

    expect(getByTestId('history-button')).toHaveAttribute(
      'data-test',
      'custom-attr'
    );
  });
});
