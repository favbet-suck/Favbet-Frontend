import { fireEvent, render, screen } from '@testing-library/react';
import { NOTIFICATION_TYPES } from '../../constants';
import { notificationsActions } from '../../store';
import { Message, TransactionResultToast } from './index';

jest.mock('@alf/uikit', () => ({
  Notification: ({
    message,
    onClose,
    className,
    classNames,
    ...props
  }: {
    message: React.ReactNode;
    onClose: () => void;
    className?: string;
    classNames?: Record<string, string>;
  }) => (
    <div
      data-testid="notification"
      className={className}
      data-classnames={JSON.stringify(classNames)}
      {...props}
    >
      {message}
      <button data-testid="close-button" onClick={onClose}>
        Close
      </button>
    </div>
  ),
  Box: ({
    children,
    className,
    ...props
  }: {
    children: React.ReactNode;
    className?: string;
  }) => (
    <div data-testid="box" className={className} {...props}>
      {children}
    </div>
  ),
  AText: ({
    children,
    className,
    dangerouslySetInnerHTML,
    ...props
  }: {
    children?: React.ReactNode;
    className?: string;
    dangerouslySetInnerHTML?: { __html: string };
  }) => (
    <div
      data-testid="text"
      className={className}
      dangerouslySetInnerHTML={dangerouslySetInnerHTML}
      {...props}
    >
      {children}
    </div>
  )
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({
    name,
    className,
    size,
    ...props
  }: {
    name: string;
    className?: string;
    size?: string;
  }) => (
    <div
      data-testid="icon"
      data-name={name}
      className={className}
      data-size={size}
      {...props}
    />
  )
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: (key: string) => key
  }))
}));

jest.mock('@namespace/themes', () => ({
  useGetThemeConfig: jest.fn(() => ({
    toastClassName: 'custom-toast-class',
    toastCloseIconClassName: 'custom-close-icon-class',
    toastMessageClassName: 'custom-message-class',
    completedIcon: 'custom-completed-icon',
    canceledIcon: 'custom-canceled-icon'
  }))
}));

jest.mock('../../store', () => ({
  notificationsActions: {
    removeNotification: jest.fn()
  }
}));

describe('TransactionResultToast', () => {
  const mockRemoveNotification =
    notificationsActions.removeNotification as jest.MockedFunction<
      typeof notificationsActions.removeNotification
    >;

  describe('Rendering', () => {
    it('should render notification element', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      expect(screen.getByTestId('notification')).toBeInTheDocument();
    });

    it('should render box element', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      expect(screen.getByTestId('box')).toBeInTheDocument();
    });

    it('should render icon element', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      expect(screen.getByTestId('icon')).toBeInTheDocument();
    });

    it('should render text element', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      expect(screen.getByTestId('text')).toBeInTheDocument();
    });

    it('should render close button', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      expect(screen.getByTestId('close-button')).toBeInTheDocument();
    });

    it('should apply custom toast class', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const notification = screen.getByTestId('notification');
      expect(notification).toHaveClass('custom-toast-class');
    });

    it('should apply custom close icon class', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const notification = screen.getByTestId('notification');
      const classNames = JSON.parse(
        notification.getAttribute('data-classnames') || '{}'
      ) as Record<string, string>;

      expect(classNames.closeIconClassName).toBe('custom-close-icon-class');
    });

    it('should apply message wrapper class', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const notification = screen.getByTestId('notification');
      const classNames = JSON.parse(
        notification.getAttribute('data-classnames') || '{}'
      ) as Record<string, string>;

      expect(classNames.messageWrapperClassName).toBeDefined();
    });

    it('should apply message container class', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const notification = screen.getByTestId('notification');
      const classNames = JSON.parse(
        notification.getAttribute('data-classnames') || '{}'
      ) as Record<string, string>;

      expect(classNames.messageClassName).toBeDefined();
    });
  });

  describe('Message Translation', () => {
    it('displays deposit success message for completed deposit', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const textElement = screen.getByTestId('text');

      expect(textElement).toHaveTextContent(
        'web.balance.deposit.toaster.success'
      );
    });

    it('displays deposit success in profile message for completed deposit in profile', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: true,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const textElement = screen.getByTestId('text');

      expect(textElement).toHaveTextContent(
        'web.balance.deposit.toaster.success.inprofile'
      );
    });

    it('displays deposit error message for canceled deposit', () => {
      const notificationProps: Message = {
        status: 'canceled',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const textElement = screen.getByTestId('text');

      expect(textElement).toHaveTextContent(
        'web.balance.deposit.toaster.error'
      );
    });

    it('displays deposit pending message for pending deposit', () => {
      const notificationProps: Message = {
        status: 'pending',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const textElement = screen.getByTestId('text');

      expect(textElement).toHaveTextContent(
        'web.balance.deposit.toaster.pending'
      );
    });

    it('displays withdrawal success message for completed withdrawal', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'WITHDRAWAL'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const textElement = screen.getByTestId('text');

      expect(textElement).toHaveTextContent(
        'web.balance.withdraw.toaster.success'
      );
    });

    it('displays withdrawal error message for canceled withdrawal', () => {
      const notificationProps: Message = {
        status: 'canceled',
        isInProfile: false,
        type: 'WITHDRAWAL'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const textElement = screen.getByTestId('text');

      expect(textElement).toHaveTextContent(
        'web.balance.withdraw.toaster.error'
      );
    });

    it('displays withdrawal pending message for pending withdrawal', () => {
      const notificationProps: Message = {
        status: 'pending',
        isInProfile: false,
        type: 'WITHDRAWAL'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const textElement = screen.getByTestId('text');

      expect(textElement).toHaveTextContent(
        'web.balance.withdraw.toaster.pending'
      );
    });
  });

  describe('Icon Rendering', () => {
    it('should set correct icon size', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const icon = screen.getByTestId('icon');

      expect(icon).toHaveAttribute('data-size', 'ms');
    });

    it('should render completed icon for completed status', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const icon = screen.getByTestId('icon');

      expect(icon).toHaveAttribute('data-name', 'custom-completed-icon');
    });

    it('should render canceled icon for canceled status', () => {
      const notificationProps: Message = {
        status: 'canceled',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const icon = screen.getByTestId('icon');

      expect(icon).toHaveAttribute('data-name', 'custom-canceled-icon');
    });
  });

  describe('Close Functionality', () => {
    it('should call removeNotification when close button is clicked', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const closeButton = screen.getByTestId('close-button');
      fireEvent.click(closeButton);

      expect(mockRemoveNotification).toHaveBeenCalled();
    });

    it('should call removeNotification with correct notification type', () => {
      const notificationProps: Message = {
        status: 'completed',
        isInProfile: false,
        type: 'DEPOSIT'
      };

      render(<TransactionResultToast notificationProps={notificationProps} />);

      const closeButton = screen.getByTestId('close-button');
      fireEvent.click(closeButton);

      expect(mockRemoveNotification).toHaveBeenCalledWith(
        NOTIFICATION_TYPES.TRANSACTION_RESULT
      );
    });
  });
});
