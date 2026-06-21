import type { ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import {
  notificationCenterActions,
  useNotificationCenterStore
} from '../../../../store';
import { prepareFilterForRequest } from '../../../../utils/prepareFilterForRequest';
import { Filters } from './index';

const filterOnSetHandlers: Array<(next: unknown) => void> = [];

jest.mock('@namespace/common', () => ({
  DateSelect: ({ children }: { children?: ReactNode }) => (
    <div data-testid="date-select">{children}</div>
  ),
  Filter: ({
    onSet,
    classNames,
    'data-role': dataRole
  }: {
    onSet: (value: unknown) => void;
    classNames?: Record<string, string>;
    'data-role'?: string;
  }) => {
    filterOnSetHandlers.push(onSet);
    return (
      <div
        data-testid="filter"
        data-role={dataRole}
        data-class={classNames?.filterClassName}
      >
        Filter
      </div>
    );
  },
  FILTER_URL_USE_TYPE: {
    REPLACE: 'replace'
  }
}));

jest.mock('../../../../constants', () => ({
  ALL_FILTER_TYPE: 'all',
  CATEGORIES_FILTER: ['promo'],
  CATEGORIES_FILTER_DEFAULT_OPTIONS: [],
  DATE_FILTER: ['90'],
  STATUS_FILTER: ['read']
}));

jest.mock('../../../../utils/prepareFilterForRequest', () => ({
  prepareFilterForRequest: jest.fn()
}));

const { FETCH_MESSAGES_LIST_DATA } = jest.mocked(notificationCenterActions);

describe('Filters', () => {
  const prepareFilterMock = prepareFilterForRequest as jest.Mock;

  beforeEach(() => {
    filterOnSetHandlers.length = 0;
    useNotificationCenterStore.setState({
      messagesListPaginationData: {
        initialLimit: 30,
        offset: 0,
        totalCount: 30
      }
    });
    prepareFilterMock.mockReturnValue({
      category: 'promo',
      status: 'read',
      date_range: { from: 1, to: 2 }
    });
  });

  it('renders filter wrapper', () => {
    render(
      <Filters
        data-role="messages"
        setFilter={jest.fn()}
        classNames={{ filterClassName: 'filter-class' }}
      />
    );

    expect(screen.getByTestId('filter')).toBeInTheDocument();
  });

  it('applies filter and fetches messages list', () => {
    const setFilter = jest.fn();

    render(
      <Filters
        data-role="messages"
        setFilter={setFilter}
        classNames={{ filterClassName: 'filter-class' }}
      />
    );

    const onSet = filterOnSetHandlers[0];
    onSet({
      category: 'promo',
      status: 'read',
      dateOptionId: '90'
    });

    expect(setFilter).toHaveBeenCalledWith({
      category: 'promo',
      status: 'read',
      dateOptionId: '90'
    });
    expect(FETCH_MESSAGES_LIST_DATA).toHaveBeenCalledWith({
      filter: {
        category: 'promo',
        status: 'read',
        date_range: { from: 1, to: 2 }
      },
      pagination: {
        limit: 30,
        offset: 0
      }
    });
  });

  it('does not fetch when filter is empty', () => {
    const setFilter = jest.fn();

    render(
      <Filters
        data-role="messages"
        setFilter={setFilter}
        classNames={{ filterClassName: 'filter-class' }}
      />
    );

    const onSet = filterOnSetHandlers[0];
    onSet({});

    expect(setFilter).not.toHaveBeenCalled();
    expect(FETCH_MESSAGES_LIST_DATA).not.toHaveBeenCalled();
  });
});
