import { render, screen } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { EmptyBetInsuranceList } from './index';

jest.mock('@alf/uikit', () => ({
  AText: jest.fn(({ children }) => <span>{children}</span>),
  Box: jest.fn(({ children }) => <div>{children}</div>)
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(),
  useOtherSettings: jest.fn().mockReturnValue({
    hideBonusDetailsOffer: false
  })
}));

jest.mock('@namespace/i18n', () => ({
  LocalizedLink: jest.fn(({ children }) => <a href="/test">{children}</a>),
  useI18n: jest.fn()
}));

jest.mock('@namespace/icons2', () => ({
  Image: jest.fn(() => <img data-testid="bonus-icon" alt="test" />)
}));

describe('EmptyBetInsuranceList', () => {
  const mockT = jest.fn();
  const mockUseI18n = useI18n as jest.Mock;
  const mockUseGeneralRoutes = useGeneralRoutes as jest.Mock;
  const mockLocalizedLink = LocalizedLink as unknown as jest.Mock;
  const mockImage = Image as jest.Mock;

  beforeEach(() => {
    mockT.mockImplementation((key: string) => key);
    mockUseI18n.mockReturnValue({ t: mockT });
    mockUseGeneralRoutes.mockReturnValue({ betInsurance: '/bet-insurance' });
    jest.clearAllMocks();
  });

  it('should render with all components', () => {
    render(<EmptyBetInsuranceList />);

    expect(screen.getByTestId('bonus-icon')).toBeInTheDocument();
  });

  it('should call required hooks', () => {
    render(<EmptyBetInsuranceList />);

    expect(mockUseI18n).toHaveBeenCalled();
    expect(mockUseGeneralRoutes).toHaveBeenCalled();
  });

  it('should call translations for all text content', () => {
    render(<EmptyBetInsuranceList />);

    expect(mockT).toHaveBeenCalledWith(
      'web.account.bonuscard.betinsurance.title'
    );
    expect(mockT).toHaveBeenCalledWith(
      'web.account.bonuscard.betinsurance.info'
    );
    expect(mockT).toHaveBeenCalledWith(
      'web.account.bonuscard.betinsurance.info2'
    );
    expect(mockT).toHaveBeenCalledWith(
      'web.account.bonuscard.betinsurance.link'
    );
    expect(mockT).toHaveBeenCalledWith(
      'web.account.bonuscard.betinsurance.emptyList'
    );
  });

  it('should render image with correct props', () => {
    render(<EmptyBetInsuranceList />);

    expect(mockImage).toHaveBeenCalledWith(
      {
        className: expect.any(String),
        name: 'general/bonus',
        alt: ''
      },
      undefined
    );
  });

  it('should render LocalizedLink with bet insurance route', () => {
    render(<EmptyBetInsuranceList />);

    expect(mockLocalizedLink).toHaveBeenCalledWith(
      {
        className: expect.any(String),
        to: '/bet-insurance',
        children: expect.any(Object)
      },
      undefined
    );
  });
});
