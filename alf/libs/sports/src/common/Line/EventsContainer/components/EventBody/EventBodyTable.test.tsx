import { render } from '@testing-library/react';
import { EventBodyTable } from './EventBodyTable';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest
    .fn()
    .mockReturnValue([
      { role: 'application', settings: { lineViewType: 'table' } }
    ])
}));
jest.mock('@namespace/cms', () => ({
  ...jest.requireActual('@namespace/cms'),
  useGeneralRoutes: jest.fn().mockReturnValue({ cyberSport: '/cyberSport' })
}));
jest.mock('@namespace/analytics', () => ({
  ...jest.requireActual('@namespace/analytics'),
  useLogAmplitude: jest.fn()
}));
jest.mock('@namespace/router', () => ({
  ...jest.requireActual('@namespace/router'),
  push: jest.fn()
}));
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: jest.fn(),
  useLocation: jest.fn().mockReturnValue({ pathname: 'test' })
}));
jest.mock('@namespace/i18n', () => ({
  ...jest.requireActual('@namespace/i18n'),
  useGetActualPrefixForPath: jest.fn().mockReturnValue(() => {})
}));
jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

jest.mock('@namespace/games', () => ({
  getFeedGames: jest.fn()
}));

describe('src/common/Line/EventsContainer/components/EventBody/EventBodyTable', () => {
  const props = {
    lineView: 'table',
    eventId: 1,
    lineKey: 1,
    isLiveEvents: true,
    isDesktop: true,
    isLoggedIn: false,
    isShowStatUrl: true,
    classNames: {},
    increasedOdds: false,
    headGroups: false,
    isDisplayHeadMarkets: false
  };

  it('should render "event-body-{id}"', () => {
    const { container } = render(<EventBodyTable {...props} />);

    const result = container.querySelector(
      `[data-role="event-body-${props.eventId}"]`
    );

    expect(result).toBeInTheDocument();
  });

  it('should render "event-date"', () => {
    const { container } = render(<EventBodyTable {...props} />);

    const result = container.querySelector('[data-role="event-date"]');

    expect(result).toBeInTheDocument();
  });

  it('should render "event-time"', () => {
    const { container } = render(<EventBodyTable {...props} />);

    const result = container.querySelector('[data-role="event-time"]');

    expect(result).toBeInTheDocument();
  });
});
