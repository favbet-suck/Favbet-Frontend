import type { JSX, ReactNode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { logAction, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useRouteParams } from '@namespace/router';
import {
  MessageDetails,
  notificationCenterActions,
  useNotificationCenterStore
} from '../../store';
import { NotificationMessageDetails } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    'data-role': dataRole,
    className,
    component: Component
  }: {
    children: ReactNode;
    'data-role'?: string;
    className?: string;
    component?: (props: { children: ReactNode }) => JSX.Element;
  }) => {
    const content = (
      <div data-role={dataRole} className={className}>
        {children}
      </div>
    );

    return Component ? <Component>{content}</Component> : content;
  },
  AText: ({
    children,
    'data-role': dataRole,
    className
  }: {
    children?: ReactNode;
    'data-role'?: string;
    className?: string;
  }) => (
    <span data-role={dataRole} className={className}>
      {children}
    </span>
  )
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: ({ children }: { children: ReactNode }) => (
    <div data-testid="personal-office-wrapper">{children}</div>
  )
}));

jest.mock('@namespace/analytics', () => ({
  logAction: jest.fn(),
  useLogAmplitude: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: (key: string) => key,
    f: {
      getFormats: () => ({ dd_MM_yyyy: 'dd_MM_yyyy' }),
      getDateTime: ({ date }: { date?: number } = {}) => ({
        toFormat: () => `formatted-${date}`
      })
    }
  }))
}));

jest.mock('@namespace/icons2', () => ({
  Image: () => <div data-testid="message-image" />
}));

jest.mock('@namespace/router', () => ({
  useRouteParams: jest.fn()
}));

const { FETCH_MESSAGE_DETAILS } = jest.mocked(notificationCenterActions);

describe('NotificationMessageDetails', () => {
  const useGeneralRoutesMock = useGeneralRoutes as jest.Mock;
  const useRouteParamsMock = useRouteParams as jest.Mock;
  const useLogAmplitudeMock = useLogAmplitude as jest.Mock;

  beforeEach(() => {
    useGeneralRoutesMock.mockReturnValue({ messagePreview: '/messages' });
    useRouteParamsMock.mockReturnValue({ messageId: '123' });
    FETCH_MESSAGE_DETAILS.mockReset();
    useNotificationCenterStore.setState({
      messageDetails: {
        date: 1700000000,
        title: 'Message title',
        paContent: '<p>Body</p>'
      } as MessageDetails,
      isFetchingMessageDetails: false
    });
    useLogAmplitudeMock.mockReturnValue(jest.fn());
  });

  it('renders null while loading', () => {
    useNotificationCenterStore.setState({
      messageDetails: {},
      isFetchingMessageDetails: true
    });

    const { container } = render(<NotificationMessageDetails />);

    expect(container).toBeEmptyDOMElement();
  });

  it('fetches message details when messageId exists', () => {
    render(<NotificationMessageDetails />);

    expect(FETCH_MESSAGE_DETAILS).toHaveBeenCalledWith(123);
  });

  it('renders message content and formatted date', () => {
    render(<NotificationMessageDetails />);

    expect(screen.getByText('Message title')).toBeInTheDocument();
    expect(screen.getByText('messages.preview.date:')).toBeInTheDocument();
    expect(screen.getByText('formatted-1700000000000')).toBeInTheDocument();
    expect(screen.getByTestId('personal-office-wrapper')).toBeInTheDocument();
  });

  it('tracks clicks on content button with params', () => {
    const logAmplitude = jest.fn();
    useLogAmplitudeMock.mockReturnValue(logAmplitude);

    const button = document.createElement('button');
    button.setAttribute(
      'data-params-message-btn',
      JSON.stringify({
        event_type: 'click_event',
        event_properties: { foo: 'bar' }
      })
    );
    document.body.appendChild(button);

    render(<NotificationMessageDetails />);

    fireEvent.click(button);

    expect(logAmplitude).toHaveBeenCalledWith({
      actionName: 'click_event',
      attributes: { foo: 'bar' }
    });
    expect(logAction).toHaveBeenCalledWith('click_event', { foo: 'bar' });

    document.body.removeChild(button);
  });
});
