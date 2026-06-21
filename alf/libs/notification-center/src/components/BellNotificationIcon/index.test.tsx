import { fireEvent, render } from '@testing-library/react';
import {
  notificationCenterActions,
  useNotificationCenterStore
} from '../../store';
import { BellNotificationIcon } from './index';

const SET_IS_NOTIFICATIONS_LIST_OPENED = jest.spyOn(
  notificationCenterActions,
  'SET_IS_NOTIFICATIONS_LIST_OPENED'
);

describe('BellNotificationIcon', () => {
  it('renders custom bell icon when bellIconSrc is provided', () => {
    const { container } = render(
      <BellNotificationIcon bellIconSrc="/bell.svg" />
    );

    const bellIcon = container.querySelector('img[src="/bell.svg"]');
    expect(bellIcon).toBeInTheDocument();
  });

  it('uses default icon when bellIconSrc is not provided', () => {
    const { container } = render(<BellNotificationIcon />);

    const bellIcon = container.querySelector('img');
    expect(bellIcon).not.toBeInTheDocument();
  });

  it('shows counter icon and data-role when there are notifications', () => {
    useNotificationCenterStore.setState({ hasNotifications: true });

    const { container } = render(
      <BellNotificationIcon counterIconSrc="/counter.svg" />
    );

    const counterIcon = container.querySelector(
      'img[src="/counter.svg"][alt="new notifications"]'
    );
    expect(counterIcon).toBeInTheDocument();

    const wrapper = container.querySelector(
      '[data-role="notification-center-bell-has-notifications"]'
    );
    expect(wrapper).toBeInTheDocument();
  });

  it('applies active and wrapper classes when provided', () => {
    const { container } = render(
      <BellNotificationIcon
        active={true}
        classNames={{
          iconActiveClass: 'active-class',
          iconWrapperClass: 'wrapper-class'
        }}
      />
    );

    const wrapper = container.querySelector('.wrapper-class');
    expect(wrapper).toBeInTheDocument();
    expect(wrapper).toHaveClass('active-class');
  });

  it('toggles notifications list on click', () => {
    const { container } = render(<BellNotificationIcon />);

    const wrapper = container.querySelector(
      '[data-role="notification-center-bell"]'
    );
    expect(wrapper).toBeInTheDocument();
    if (!wrapper) {
      return;
    }

    fireEvent.click(wrapper);

    expect(SET_IS_NOTIFICATIONS_LIST_OPENED).toHaveBeenCalledTimes(1);
    expect(SET_IS_NOTIFICATIONS_LIST_OPENED).toHaveBeenCalledWith(
      expect.any(Function)
    );
  });
});
