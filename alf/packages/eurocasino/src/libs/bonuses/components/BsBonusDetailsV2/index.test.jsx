import { act, render } from '@testing-library/react';
import {
  useBsBonusDetailsFetchCallback,
  useIsBsWagerBonusActive
} from '@namespace/bonuses';
import BsBonusDetailsV2 from './BsBonusDetailsV2';

let mockFetchBonusDetails = jest.fn();
let mockAcceptBonus = jest.fn();
let mockReplace = jest.fn();

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(),
  useComponentConfig: jest.fn(() => ({ isHeaderBackShow: true })),
  useGeneralRoutes: jest.fn(() => ({
    bsBonusDetails: '/bonuses/details',
    bonusesV2All: '/bonuses'
  }))
}));

jest.mock('@namespace/router', () => ({
  useRouteParams: jest.fn(() => ({ bonusId: 'bs123' })),
  useHistory: jest.fn(() => ({
    replace: mockReplace
  }))
}));

jest.mock('@namespace/bonuses', () => {
  mockAcceptBonus = jest.fn();

  return {
    bonusSystemStates: {
      POTENTIAL: 'potential',
      PROPOSED: 'proposed',
      WAGERING: 'wagering'
    },
    PWS_BONUS_TYPE: 'pws',
    useBsBonusDetailsFetchCallback: jest.fn(),
    useBsBonus: jest.fn().mockReturnValue({
      state: 'proposed',
      bonusName: 'Monday 30%',
      campaignId: 'bs123',
      fullBonusType: 'bs_pwb',
      bonusType: 'pwb',
      isShowButton: true,
      buttonType: 'accept',
      bonusDetailsList: []
    }),
    useBsBonusActions: jest.fn(() => ({
      acceptBonus: mockAcceptBonus,
      isRequestProcessing: false
    })),
    useIsBsWagerBonusActive: jest.fn(),
    BONUS_TYPE: {
      BS_PWB: 'bs_pwb',
      BS_PWS: 'bs_pws',
      BS_FS: 'bs_fs',
      CRM_FUNDS: 'crm_funds',
      CRM_FREE_SPINS: 'crm_free_spins',
      CRM_RISK_FREE: 'crm_risk_free'
    }
  };
});

jest.mock('@namespace/common', () => ({
  BonusHunterWrapper: ({ children }) => <div>{children}</div>,
  ConfirmModal: ({ onConfirm, title }) => (
    <div data-testid="confirm-modal" onClick={onConfirm}>
      {title}
    </div>
  )
}));

jest.mock('../../common/BonusBackHeader', () => ({
  BonusBackHeader: ({ title, bonusName, ...props }) => (
    <div data-testid="bonus-back-header" {...props}>
      {title}
    </div>
  )
}));

jest.mock('../../common/BsBonusDetailsCommon', () => ({
  BsBonusDetailsCommon: ({ onAccept, bonusDetails }) => (
    <div data-testid="bs-bonus-details" onClick={onAccept}>
      {bonusDetails.bonusName}
    </div>
  )
}));

jest.mock('../../../../components/ErrorPage', () => ({
  ErrorPage: () => <div data-testid="error-page">Error Page</div>
}));

jest.mock('../../constants', () => ({
  BONUS_CARD_COLORS: {
    BLUE: 'blue',
    GREEN: 'green',
    ORANGE: 'orange'
  }
}));

describe('libs/bonuses/components/FundsBsBonusDetails', () => {
  beforeEach(() => {
    mockFetchBonusDetails = jest.fn();
    mockAcceptBonus = jest.fn();
    mockReplace = jest.fn();

    useBsBonusDetailsFetchCallback.mockReturnValue({
      fetchBonusDetails: mockFetchBonusDetails,
      isFetchingDetails: true
    });
  });

  it('calls fetchBonusDetails when mounting', () => {
    render(<BsBonusDetailsV2 />);

    expect(mockFetchBonusDetails).toHaveBeenCalled();
  });

  it('renders `BonusBackHeader` if isHeaderBackShow=true and there is no loading', () => {
    useBsBonusDetailsFetchCallback.mockReturnValue({
      fetchBonusDetails: mockFetchBonusDetails,
      isFetchingDetails: false
    });
    const { getByTestId } = render(<BsBonusDetailsV2 />);

    expect(getByTestId('bonus-back-header')).toHaveTextContent(
      'content.bonus.template.name.bs.bs123'
    );
  });

  it('renders `ConfirmModal` if `isDisplayConfirmModal = true`', () => {
    useIsBsWagerBonusActive.mockReturnValue(true);
    const { getByTestId } = render(<BsBonusDetailsV2 />);

    act(() => {
      getByTestId('bs-bonus-details').click();
    });

    expect(getByTestId('confirm-modal')).toBeInTheDocument();
  });

  it('calls `setIsDisplayConfirmModal(true)` if `isBsWagerActive` and `state === PROPOSED`', () => {
    useIsBsWagerBonusActive.mockReturnValue(true);

    const { getByTestId } = render(<BsBonusDetailsV2 />);

    act(() => {
      getByTestId('bs-bonus-details').click();
    });

    expect(getByTestId('confirm-modal')).toBeInTheDocument();
  });
});
