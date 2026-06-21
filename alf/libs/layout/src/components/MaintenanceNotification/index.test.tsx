import React from 'react';
import { render, screen } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import MaintenanceNotification from './index';

import styles from './index.module.css';

jest.mock('@namespace/cms', () => ({
  __esModule: true,
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/user/src/store', () => ({
  useIsLoggedIn: jest.fn(() => true)
}));

jest.mock('@namespace/themes', () => ({
  useThemeComponents: jest.fn(() => ({})),
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  }
}));

jest.mock('./index.module.css', () => ({
  __esModule: true,
  default: { overlay: 'old-overlay' }
}));

jest.mock('./indexNew.module.css', () => ({
  __esModule: true,
  default: {
    closeIcon: 'new-close',
    iconPosition: 'new-icon-pos',
    wrapper: 'new-wrapper',
    overlay: 'new-overlay'
  }
}));

jest.mock('../../common/NotificationBanner', () => ({
  __esModule: true,
  default: (props: Record<string, unknown>) => (
    <div data-testid="banner" data-props={JSON.stringify(props)} />
  )
}));

const mockUseOtherSettings = useOtherSettings as jest.Mock;

const setNow = (ts: number) => {
  jest.spyOn(Date, 'now').mockReturnValue(ts);
};

const getBannerProps = () => {
  const el = screen.getByTestId('banner');
  return JSON.parse(el.getAttribute('data-props') || '{}');
};

describe('MaintenanceNotification', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns null when no snippetId', () => {
    mockUseOtherSettings.mockReturnValue({});
    setNow(1000);
    const { container } = render(<MaintenanceNotification />);

    expect(container.firstChild).toBeNull();
  });

  it('returns null when startDate is in the future', () => {
    mockUseOtherSettings.mockReturnValue({
      maintenanceNotification: { snippetId: 'abc', startDate: 2000 }
    });
    setNow(1000);
    const { container } = render(<MaintenanceNotification />);

    expect(container.firstChild).toBeNull();
  });

  it('returns null when endDate is in the past', () => {
    mockUseOtherSettings.mockReturnValue({
      maintenanceNotification: { snippetId: 'abc', endDate: 500 }
    });
    setNow(1000);
    const { container } = render(<MaintenanceNotification />);

    expect(container.firstChild).toBeNull();
  });

  it('renders NotificationBanner with default style when snippetId is valid', () => {
    mockUseOtherSettings.mockReturnValue({
      maintenanceNotification: { snippetId: 'abc', expires: '2025-12-31' }
    });
    setNow(1000);
    render(<MaintenanceNotification />);
    const props = getBannerProps();

    expect(props.snippetId).toBe('abc');
    expect(props.customStyle).toBe(styles.overlay);
  });

  it('applies new popup config when isNewPopup is true', () => {
    mockUseOtherSettings.mockReturnValue({
      maintenanceNotification: { snippetId: 'abc', isNewPopup: true }
    });
    setNow(1000);
    render(<MaintenanceNotification />);
    const props = getBannerProps();

    expect(props.closeIconClass).toBe('new-close');
    expect(props.iconPositionClass).toBe('new-icon-pos');
    expect(props.overlayClass).toBe('new-wrapper');
    expect(props.customStyle).toBe('new-overlay');
  });
});
