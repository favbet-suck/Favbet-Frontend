import { render } from '@testing-library/react';
import { EventIcons } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest
    .fn()
    .mockReturnValue([{ settings: { lineViewType: 'table' } }])
}));
jest.mock('@namespace/analytics', () => ({
  ...jest.requireActual('@namespace/analytics'),
  useLogAmplitude: jest.fn()
}));
jest.mock('@namespace/cms', () => ({
  ...jest.requireActual('@namespace/cms'),
  useGeneralRoutes: jest.fn().mockReturnValue({ cyberSport: '/cyberSport' }),
  useShowStatistics: jest.fn().mockReturnValue(true)
}));
jest.mock('../../hooks/useVideoStreamInfo', () => ({
  useVideoStreamInfo: jest.fn().mockReturnValue({
    isShowVideo: true,
    isVideoFree: true
  })
}));
jest.mock('@namespace/icons2', () => ({
  Icon: (props: { ['data-role']: string }) => <div {...props} />
}));

describe('libs/sports/src/common/EventIcons', () => {
  it('should render "sportsBook-event-videoIcon"', () => {
    const { container } = render(
      <EventIcons
        eventId={1}
        isLiveEvents={true}
        amplitudeEntryPoint="unit-test"
      />
    );

    const result = container.querySelector(
      '[data-role="sportsBook-event-videoIcon"]'
    );

    expect(result).toBeInTheDocument();
  });

  it('should render "event-statistics-icon"', () => {
    const { container } = render(
      <EventIcons
        eventId={1}
        isLiveEvents={true}
        amplitudeEntryPoint="unit-test"
      />
    );

    const result = container.querySelector(
      '[data-role="event-statistics-icon"]'
    );

    expect(result).toBeInTheDocument();
  });

  it('should render "sport-event-markets-counter"', () => {
    const { container } = render(
      <EventIcons
        eventId={1}
        isLiveEvents={true}
        amplitudeEntryPoint="unit-test"
      />
    );

    const result = container.querySelector(
      '[data-role="sport-event-markets-counter"]'
    );

    expect(result).toBeInTheDocument();
  });
});
