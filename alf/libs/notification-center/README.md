# @namespace/notification-center

A comprehensive notification center module that provides a complete notification management system with critical notifications, message handling, and user interface components for displaying and managing notifications.

## Core Features

- **Notification Center UI**: Complete notification center interface with bell icon and notification list
- **Critical Notifications**: High-priority notifications that can overlay the interface
- **Message Management**: Support for different message types (news, promos, bonuses, support, etc.)
- **Filtering & Categorization**: Advanced filtering by date, category, and read status
- **Socket Integration**: Real-time notification updates via WebSocket connections
- **State Management**: Centralized store for notification center state

## Main Components

### NotificationCenter

The main component that renders the complete notification center interface.

```javascript
import { NotificationCenter } from '@namespace/notification-center';

function App() {
  return (
    <NotificationCenter
      bellIconSrc="/path/to/bell-icon.svg"
      counterIconSrc="/path/to/counter-icon.svg"
      criticalSettings={{
        withOverlay: true,
        hideDelay: 5000,
        criticalButtonActionType: 'primary'
      }}
      isNeedNotificationCounter={true}
    />
  );
}
```

## Hooks

### useCriticalNotification

Manages critical notifications that require immediate user attention.

```javascript
import { useCriticalNotification } from '@namespace/notification-center';

export const MyComponent = () => {
  useCriticalNotification({
    withOverlay: true,
    hideDelay: 10000,
    criticalButtonActionType: 'primary'
  });
};
```

### Other Hooks

- `useFetchNotificationsList`: Fetches and manages the notifications list
- `useNotificationsInitialData`: Loads initial notification data
- `useSubscribeSocketNotifications`: Manages WebSocket subscription for real-time updates
- `useUpdateMessagesCount`: Updates unread message counters
- `useIsCritAllowedOnCurrentPage`: Determines if critical notifications are allowed on current page

## Message Types and Filtering

The notification center supports various message types:

```javascript
// Available message types
const messageTypes = {
  BONUS: 'bonus',
  NEWS: 'news',
  PROMO: 'promo',
  SUPPORT: 'support',
  SPORT: 'sport',
  CASINO: 'casino'
};

// Filtering options
const filters = {
  // Date filters
  dates: ['2', '7', '30', '90'], // days

  // Category filters
  categories: ['news', 'promo', 'support', 'bonus', 'sport', 'casino', 'all'],

  // Status filters
  status: ['read', 'unread', 'all']
};
```

## API Integration

The notification center integrates with backend APIs:

- `getNotificationsList`: Fetches paginated notifications
- `getNotificationsInitialData`: Gets initial notification data
- `getMessagesList`: Fetches user messages
- `getMessageDetails`: Gets detailed message content
- `getUnreadMessagesCount`: Retrieves unread message count
- `readNotification`: Marks notification as read
- `skipNotification`: Skips/dismisses notification

## Testing Critical Notifications

For development and testing purposes, you can trigger critical notifications manually:

```javascript
import { useNotificationEventCallback } from '@namespace/notification-center/hooks/useNotificationEventCallback';

export const TestComponent = () => {
  const callback = useNotificationEventCallback();

  useEffect(() => {
    // Simulate critical notification after 3 seconds
    setTimeout(() => {
      callback({
        data: {
          notification: {
            // Notification configuration
          },
          has_notifications: true
        }
      });
    }, 3000);
  }, [callback]);

  return null;
};
```

⚠️ **Important**: Remove test code before deploying to production.

## Integration with @namespace/notifications

The notification-center library works closely with the `@namespace/notifications` library:

- Uses the notification system for displaying critical notifications
- Leverages notification priorities and queue management
- Integrates with the global notification store

## State Management

The notification center maintains its own state store that includes:

- `notifications`: List of current notifications
- `criticalNotifications`: List of critical notifications
- `isNotificationsListOpened`: Whether the notification list is open
- `messages`: User messages data
- `unreadMessagesCount`: Count of unread messages

## Styling and Customization

The notification center supports extensive customization through:

- Custom CSS class names for all components
- Custom icons for different message types
- Configurable styling for critical notifications
- Responsive design support

## Usage Examples

### Basic Integration

```javascript
export const NotificationCenter = () => {
  const { isMobile } = useDeviceStore();

  return (
    <CoreNotificationCenter
      bellIconSrc="/images/notifications/bell.svg"
      counterIconSrc="/images/notifications/notification-new.svg"
      customIcons={NOTIFICATION_ICON_BY_TYPE}
      isNeedNotificationCounter={true}
      emptyData={{
        imgName: 'general/open_mail',
        imgSize: isMobile ? '120px' : '60px'
      }}
      criticalSettings={{
        withOverlay: false,
        hideDelay: 5000
      }}
      classNames={{
        listClassNames: {
          wrapperClass: styles.listWrapper,
          listClassName: styles.listClassName,
          headerClass: styles.header
        }
      }}
    />
  );
};
```

## Dependencies

- `@namespace/notifications`: Core notification system
- `@namespace/cms`: CMS integration for settings
- `@alf/uikit`: UI components and styling
- React hooks for state management and effects
