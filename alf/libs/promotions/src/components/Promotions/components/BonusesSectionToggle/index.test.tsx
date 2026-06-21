import React from 'react';
import { render, screen } from '@testing-library/react';
import { Button } from '@alf/uikit';
import { useGetBonusesCounters } from '@namespace/bonuses';
import { useRouteParams } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import {
  ALL_TYPES_BONUSES_COUNT,
  BONUSES_SECTION_ACTIVE,
  BONUSES_SECTION_AVAILABLE
} from '../../../../constants';
import type { PromoConfig } from '../../../../store/normalize/types';
import { BonusesSectionToggle } from './index';

const mockFetchBonusCounter = jest.fn();

const mockUseGetBonusesCounters = useGetBonusesCounters as unknown as jest.Mock;
const mockUseRouteParams = useRouteParams as unknown as jest.Mock;
const mockUseUserStore = useUserStore as unknown as jest.Mock;

const makePromoConfig = (showCounterActive: boolean): PromoConfig =>
  ({ bonuses: { showCounterActive } }) as unknown as PromoConfig;

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    'data-role': dataRole
  }: {
    children: React.ReactNode;
    'data-role'?: string;
  }) => <div data-role={dataRole}>{children}</div>,
  AText: ({
    children,
    'data-role': dataRole
  }: {
    children: React.ReactNode;
    'data-role'?: string;
  }) => <span data-role={dataRole}>{children}</span>,
  Button: jest.fn(
    ({
      children,
      to,
      intent,
      className,
      'data-role': dataRole
    }: {
      children: React.ReactNode;
      to?: string;
      intent?: string;
      className?: string;
      'data-role'?: string;
    }) => (
      <button
        type="button"
        data-testid={dataRole}
        data-role={dataRole}
        data-to={to}
        data-intent={intent}
        data-class={className}
      >
        {children}
      </button>
    )
  )
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    promotions: '/promotions'
  })
}));

jest.mock('@namespace/i18n', () => ({
  LocalizedLink: ({ children }: { children: React.ReactNode }) => (
    <span>{children}</span>
  ),
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/router', () => ({
  useRouteParams: jest.fn()
}));

jest.mock('@namespace/user/src/store', () => ({
  useUserStore: jest.fn()
}));

jest.mock('@namespace/bonuses', () => ({
  OTHER_BONUS_TYPES: {
    ALL_TYPES_BONUSES: 'ALL_TYPES_BONUSES'
  },
  useGetBonusesCounters: jest.fn()
}));

jest.mock('../../../../constants', () => ({
  ALL_TYPES_BONUSES_COUNT: 'ALL_TYPES_BONUSES_COUNT',
  BONUSES_SECTION_ACTIVE: 'active',
  BONUSES_SECTION_AVAILABLE: 'available'
}));

jest.mock('./index.module.css', () => ({}));

describe('BonusesSectionToggle', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockUseGetBonusesCounters.mockReturnValue(mockFetchBonusCounter);

    mockUseRouteParams.mockReturnValue({
      tag: BONUSES_SECTION_AVAILABLE
    });

    mockUseUserStore.mockReturnValue({
      [ALL_TYPES_BONUSES_COUNT]: 0
    });
  });

  it('should render buttons with correct titles', () => {
    render(
      <BonusesSectionToggle normalizedPromoTabs={makePromoConfig(true)} />
    );

    expect(
      screen.getByTestId(
        `bonusSectionToggleButton_${BONUSES_SECTION_AVAILABLE}`
      )
    ).toHaveTextContent(`web.bonuses.${BONUSES_SECTION_AVAILABLE}.title`);

    expect(
      screen.getByTestId(`bonusSectionToggleButton_${BONUSES_SECTION_ACTIVE}`)
    ).toHaveTextContent(`web.bonuses.${BONUSES_SECTION_ACTIVE}.title`);
  });

  it('should build correct links for both buttons', () => {
    render(
      <BonusesSectionToggle normalizedPromoTabs={makePromoConfig(true)} />
    );

    expect(
      screen.getByTestId(
        `bonusSectionToggleButton_${BONUSES_SECTION_AVAILABLE}`
      )
    ).toHaveAttribute('data-to', '/promotions/bonuses/available');

    expect(
      screen.getByTestId(`bonusSectionToggleButton_${BONUSES_SECTION_ACTIVE}`)
    ).toHaveAttribute('data-to', '/promotions/bonuses/active');
  });

  it('should set intent primary for active tab and quaternary for inactive', () => {
    mockUseRouteParams.mockReturnValue({
      tag: BONUSES_SECTION_ACTIVE
    });

    render(
      <BonusesSectionToggle normalizedPromoTabs={makePromoConfig(true)} />
    );

    const propsCalls = (Button as unknown as jest.Mock).mock.calls.map(
      (c) => c[0]
    );

    expect(propsCalls).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          'data-role': `bonusSectionToggleButton_${BONUSES_SECTION_AVAILABLE}`,
          intent: 'quaternary'
        }),
        expect.objectContaining({
          'data-role': `bonusSectionToggleButton_${BONUSES_SECTION_ACTIVE}`,
          intent: 'primary'
        })
      ])
    );
  });

  it('should show counter only when active tab, counter enabled and count > 0', () => {
    mockUseRouteParams.mockReturnValue({
      tag: BONUSES_SECTION_ACTIVE
    });

    mockUseUserStore.mockReturnValue({
      [ALL_TYPES_BONUSES_COUNT]: 7
    });

    render(
      <BonusesSectionToggle normalizedPromoTabs={makePromoConfig(true)} />
    );

    expect(screen.getByText('7')).toBeInTheDocument();
  });

  it('should not show counter when count is 0', () => {
    mockUseRouteParams.mockReturnValue({
      tag: BONUSES_SECTION_ACTIVE
    });

    mockUseUserStore.mockReturnValue({
      [ALL_TYPES_BONUSES_COUNT]: 0
    });

    render(
      <BonusesSectionToggle normalizedPromoTabs={makePromoConfig(true)} />
    );

    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });

  it('should call fetchBonusCounter when active tab opened and counter enabled', () => {
    mockUseRouteParams.mockReturnValue({
      tag: BONUSES_SECTION_ACTIVE
    });

    render(
      <BonusesSectionToggle normalizedPromoTabs={makePromoConfig(true)} />
    );

    expect(mockFetchBonusCounter).toHaveBeenCalled();
  });

  it('should not call fetchBonusCounter when counter disabled', () => {
    mockUseRouteParams.mockReturnValue({
      tag: BONUSES_SECTION_ACTIVE
    });

    render(
      <BonusesSectionToggle normalizedPromoTabs={makePromoConfig(false)} />
    );

    expect(mockFetchBonusCounter).not.toHaveBeenCalled();
  });
});
