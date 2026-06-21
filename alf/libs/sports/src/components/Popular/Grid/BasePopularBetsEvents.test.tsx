import { render } from '@testing-library/react';
import { useConfig } from '@namespace/cms';
import BasePopularBetsEvents from './BasePopularBetsEvents';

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
jest.mock('../../../common', () => ({
  ...jest.requireActual('../../../common'),
  EventsLineTitle: () => <div />,
  EventsLineHeadGroups: () => <div />,
  Line: () => <div />
}));
jest.mock('../../../store', () => ({
  ...jest.requireActual('../../../store'),
  useEventsByIdsToShow: jest.fn().mockReturnValue([{ eventId: 1 }])
}));

describe('BasePopularBetsEvents: ', () => {
  it('should render BasePopularBetsEvents with event-table-header-container data role', () => {
    useConfig.mockReturnValue({
      config: {
        isShowEventGroup: true,
        isHeadGroupsSortingEnabled: true,
        activeHeadGroupsAmount: 1,
        isDisplayHeadMarkets: true
      }
    });

    const { container } = render(
      <BasePopularBetsEvents
        id="prematch-line"
        sportId={1}
        sportName="soccer"
        categoryId={1}
        lineKey="lineKey"
        className=""
      />
    );

    const result = container.querySelector(
      '[data-role="event-table-header-container"]'
    );

    expect(result).toBeInTheDocument();
  });
});
