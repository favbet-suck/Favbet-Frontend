import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { BONUS_SOURCE_TYPE } from '../../../../constants';
import { BonusDetailsButton } from './index';

const mockPush = jest.fn();

jest.mock('@alf/uikit', () => ({
  Button: ({
    children,
    ...props
  }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
    <button {...props}>{children}</button>
  )
}));

jest.mock('@namespace/router', () => ({
  useHistory: () => ({
    push: mockPush
  })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (k: string) => k
  })
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    allTypesBonusesList: '/bonuses',
    fundsBonusDetails: '/funds/details',
    casinoBonusDetails: '/casino/details',
    bsBonusDetails: '/bs/details'
  })
}));

describe('BonusDetailsButton', () => {
  beforeEach(() => {
    mockPush.mockClear();
  });

  it('renders button with correct label', () => {
    render(
      <BonusDetailsButton
        bonusSourceType="crm"
        bonusId={1}
        isShowTakePart={false}
      />
    );

    expect(
      screen.getByRole('button', {
        name: 'web.bonuses.button.gotobonus'
      })
    ).toBeInTheDocument();
  });

  it('navigates to funds bonus details by default', () => {
    render(
      <BonusDetailsButton
        bonusSourceType="crm"
        bonusId={10}
        isShowTakePart={false}
      />
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'web.bonuses.button.gotobonus'
      })
    );

    expect(mockPush).toHaveBeenCalledWith('/funds/details/10');
  });

  it('navigates to casino bonus details for free spins', () => {
    render(
      <BonusDetailsButton
        bonusSourceType={BONUS_SOURCE_TYPE.CRM_FREE_SPINS}
        bonusId={5}
        isShowTakePart={false}
      />
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'web.bonuses.button.gotobonus'
      })
    );

    expect(mockPush).toHaveBeenCalledWith('/casino/details/5');
  });

  it('navigates to bs bonus details when source starts with bs', () => {
    render(
      <BonusDetailsButton
        bonusSourceType="bs_test"
        bonusId={7}
        isShowTakePart={false}
      />
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'web.bonuses.button.gotobonus'
      })
    );

    expect(mockPush).toHaveBeenCalledWith('/bs/details/7');
  });

  it('navigates to bonus list when isShowTakePart is true', () => {
    render(
      <BonusDetailsButton
        bonusSourceType="crm"
        bonusId={3}
        isShowTakePart={true}
      />
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'web.bonuses.button.gotobonus' })
    );

    expect(mockPush).toHaveBeenCalledWith('/bonuses');
  });

  it('navigates to bonus list when free spins and isShowTakePart is true', () => {
    render(
      <BonusDetailsButton
        bonusSourceType={BONUS_SOURCE_TYPE.CRM_FREE_SPINS}
        bonusId={3}
        isShowTakePart={true}
      />
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'web.bonuses.button.gotobonus' })
    );

    expect(mockPush).toHaveBeenCalledWith('/bonuses');
  });
});
