import { render } from '@testing-library/react';
import { useConfig } from '@namespace/cms';
import LiveLine from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{ userId: 1 }])
}));
jest.mock('@namespace/cms', () => ({
  ...jest.requireActual('@namespace/cms'),
  useConfig: jest.fn(),
  useSiteSettings: jest.fn().mockReturnValue({
    otherSettings: {}
  })
}));
jest.mock('../EventsLineTitle', () => ({
  __esModule: true,
  default: jest.fn(() => <div />)
}));
jest.mock('../EventsLineHeadGroups', () => ({
  __esModule: true,
  default: jest.fn(() => <div />)
}));
jest.mock('../AllPreMatchSportButton', () => ({
  __esModule: true,
  default: jest.fn(() => <div />)
}));
jest.mock('../LineSport', () => ({
  LineSport: jest.fn(() => <div />)
}));

describe('LiveLine: ', () => {
  it('should render LiveLine with event-table-header-container data role', () => {
    useConfig.mockReturnValue({
      config: {
        isHeadGroupsSortingEnabled: true,
        activeHeadGroupsAmount: 1,
        isDisplayHeadMarkets: true
      }
    });

    const { container } = render(
      <LiveLine
        id="live-line"
        sport={{
          sportId: 1,
          sportName: 'Soccer',
          eventCount: 3,
          sportSlug: 'soccer'
        }}
        isLiveEvents={true}
        isReady={true}
        isExpanded={false}
        setIsExpanded={() => {}}
      />
    );

    const result = container.querySelector(
      '[data-role="event-table-header-container"]'
    );

    expect(result).toBeInTheDocument();
  });
});
