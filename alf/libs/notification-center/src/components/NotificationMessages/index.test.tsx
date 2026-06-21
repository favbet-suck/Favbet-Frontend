import type { ReactNode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { NotificationMessages } from './index';

const mockSetFilter: Array<(next: unknown) => void> = [];
const notificationListProps: Array<Record<string, unknown>> = [];

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    className
  }: {
    children: ReactNode;
    className?: string;
  }) => <div className={className}>{children}</div>
}));

jest.mock('../../constants', () => ({
  ALL_FILTER_TYPE: 'all'
}));

jest.mock('./components/Filters', () => ({
  Filters: ({ setFilter }: { setFilter: (next: unknown) => void }) => {
    mockSetFilter.push(setFilter);
    return (
      <button
        data-testid="filters"
        onClick={() =>
          setFilter({
            status: 'unread',
            category: 'promo',
            dateOptionId: '30'
          })
        }
      >
        filters
      </button>
    );
  }
}));

jest.mock('./components/NotificationMessagesList', () => ({
  NotificationMessagesList: (props: Record<string, unknown>) => {
    notificationListProps.push(props);
    return <div data-testid="messages-list" />;
  }
}));

describe('NotificationMessages', () => {
  beforeEach(() => {
    mockSetFilter.length = 0;
    notificationListProps.length = 0;
  });

  it('passes default filter to messages list', () => {
    render(
      <NotificationMessages
        imgName="img"
        imgSize={120}
        classNames={{
          filterDropdownWrapperClassName: 'filter-dd',
          wrapperClassName: 'wrapper',
          containerClassName: 'container'
        }}
        itemProps={{
          iconSize: 's',
          categoryIconSize: 's',
          classNames: {},
          iconColor: 'txt_color_1',
          customIcons: {}
        }}
        emptySettings={{
          Link: ({ children }: { children?: ReactNode }) => (
            <span>{children}</span>
          ),
          linkText: 'link',
          linkPath: '/link'
        }}
      />
    );

    expect(screen.getByTestId('messages-list')).toBeInTheDocument();
    expect(notificationListProps[0]?.currentFilter).toEqual({
      dateOptionId: '90',
      status: 'all',
      category: 'all'
    });
  });

  it('updates currentFilter after filters change', () => {
    render(
      <NotificationMessages
        imgName="img"
        imgSize={120}
        classNames={{
          filterDropdownWrapperClassName: 'filter-dd',
          wrapperClassName: 'wrapper',
          containerClassName: 'container'
        }}
        itemProps={{
          iconSize: 's',
          categoryIconSize: 's',
          classNames: {},
          iconColor: 'txt_color_1',
          customIcons: {}
        }}
        emptySettings={{
          Link: ({ children }: { children?: ReactNode }) => (
            <span>{children}</span>
          ),
          linkText: 'link',
          linkPath: '/link'
        }}
      />
    );

    fireEvent.click(screen.getByTestId('filters'));

    expect(notificationListProps.at(-1)?.currentFilter).toEqual({
      dateOptionId: '30',
      status: 'unread',
      category: 'promo'
    });
  });
});
