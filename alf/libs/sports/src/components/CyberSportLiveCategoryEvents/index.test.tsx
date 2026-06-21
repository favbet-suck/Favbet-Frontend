import { render } from '@testing-library/react';
import { CyberSportLiveCategoryEvents } from './index';

jest.mock('@namespace/cms', () => ({
  useConfig: jest.fn().mockReturnValue({
    config: {
      isHeadGroupsSortingEnabled: true,
      activeHeadGroupsAmount: true,
      isDisplayHeadMarkets: true
    }
  }),
  useComponentConfig: jest.fn().mockReturnValue({
    isHeadGroupsSortingEnabled: true,
    isShowEventGroup: true,
    activeHeadGroupsAmount: 1,
    initialEventsLimit: 1,
    moreEventsLimit: 1
  }),
  useOtherSettings: jest.fn().mockReturnValue({
    otherSettings: {
      isChangeDefaultFilter: false
    }
  })
}));
jest.mock('@namespace/i18n', () => ({
  ...jest.requireActual('@namespace/i18n'),
  useLocation: jest.fn().mockReturnValue({
    search: ''
  })
}));

jest.mock('../../hooks/useActiveHeadGroups', () => ({
  useActiveHeadGroups: jest.fn().mockReturnValue([
    {
      id: 1,
      name: 'test'
    },
    () => {}
  ])
}));
jest.mock('../../hooks/useCyberSportGetPathParams', () => ({
  useCyberSportGetPathParams: jest.fn().mockReturnValue({
    category: 1,
    isAllSports: false,
    activeSport: {
      sportId: 1
    }
  })
}));
jest.mock('../../hooks/useGetActualCyberSportCategory', () => ({
  useGetActualCyberSportCategory: jest.fn().mockReturnValue([1])
}));
jest.mock('../../hooks/useRemoveLine', () => ({
  useRemoveLine: jest.fn()
}));
jest.mock('../../hooks/useFetchEvents', () => ({
  useFetchEvents: jest.fn().mockReturnValue({
    isEventsLoading: false,
    loadMoreEvents: jest.fn(),
    isLoadingMore: false
  })
}));
jest.mock('../../common', () => ({
  LineSport: () => <div>LineSport</div>,
  EventsLineHeader: () => <div>EventsLineHeader</div>,
  EventsLineHeadGroups: jest
    .fn()
    .mockReturnValue(<div>EventsLineHeadGroups</div>),
  EventsLineTitle: () => <div>EventsLineTitle</div>,
  WidgetWrapper: ({ 'data-role': dataRole }: { 'data-role': string }) => (
    <div data-role={dataRole}>WidgetWrapper</div>
  )
}));

describe('CyberSportLiveCategoryEvents: ', () => {
  it('should render with a data-role="liveEvents"', () => {
    const { container } = render(<CyberSportLiveCategoryEvents id={4212} />);

    const element = container.querySelector('[data-role="liveEvents"]');
    expect(element).toBeInTheDocument();
  });
});
