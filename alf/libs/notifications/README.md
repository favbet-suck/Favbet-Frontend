# @namespace/notifications

A module for managing notifications in the application. Provides a flexible system for displaying various types of notifications with priority support and customization.

## Core Features

- Support for various notification types (informational, success, error, warning)
- Priority system for managing display order
- Pop-up notifications (toasts)
- Special notifications for various scenarios (verification, limits, sessions, etc.)

## How useNotifications Works

`useNotifications` is the main hook for working with notifications in the application. It provides a simple and flexible interface for displaying various types of notifications.

### Core Methods

```typescript
const {
  successNotification,  // for successful operations
  errorNotification,    // for errors
  infoNotification,     // for informational messages
  warningNotification,  // for warnings
  customNotification    // for custom notifications
} = useNotifications();
```

### Notification Types

1. **Toast Notifications** (success, error, info, warning):
   - Pop-up notifications that automatically disappear
   - Have a default timeout (5000ms)
   - Replace each other (new notification closes the previous one)

2. **Custom Notifications**:
   - Can be permanent or with timeout
   - Support custom components

### Usage Examples

#### Basic Notifications
```typescript
function MyComponent() {
  const { successNotification, errorNotification } = useNotifications();

  const handleSuccess = () => {
    successNotification('Operation completed successfully');
  };

  const handleError = () => {
    errorNotification('An error occurred');
  };
}
```

#### Custom Notifications
```typescript
function MyComponent() {
  const { customNotification } = useNotifications();

  const handleCustom = () => {
    customNotification({
      notificationProps: {
         message: 'Custom message'
      },
      notificationType: 'customType',
      timeout: 10000, // Optional: auto-close the notification after 10 seconds
    });
  };
}
```

## Notification Priorities

Notifications have a priority system for managing display order:

```typescript
const PRIORITIES = {
  [NOTIFICATION_TYPES.SESSION_EXPIRED]: 1.1,
  [NOTIFICATION_TYPES.SESSION_EXPIRED_POPUP]: 1.2,
  [NOTIFICATION_TYPES.REALITYCHECK]: 3,
  [NOTIFICATION_TYPES.LUDOMAN_IN_VERIFICATION]: 4,
  [NOTIFICATION_TYPES.SUSPENDED_USER]: 6,
  [NOTIFICATION_TYPES.UNVERIFIED_USER]: 8.1,
  // ... and other priorities
}
```

All priorities are described in https://wiki.betinvest.work/pages/viewpage.action?spaceKey=FE&title=Notifications+priorities

### Priority Override

In some cases, you might need to override the default priority of a notification. This can be done using the `priorityOverride` parameter:

```typescript
customNotification({
  notificationProps: {
    message: 'Important message'
  },
  notificationType: 'customType',
  priorityOverride: 10
});
```

⚠️ **Important Guidelines for Using Priority Override:**

1. **Use for Dynamic Priorities Only:**
   - Use `priorityOverride` only when the priority needs to change dynamically during runtime
   - Example: When a notification's importance changes based on user actions or system state

2. **Partner-Specific Overrides:**
   - Use for partner-specific cases where the standard priority doesn't fit
   - Example: When a partner requires different priority ordering for their specific use case

3. **Default Approach:**
   - For static priorities, always add them to the `PRIORITIES` configuration
   - This ensures consistent behavior across the application
   - Makes priorities more maintainable and visible to other developers


### How Priorities Work

1. **Priority Values**:
   - Higher numbers = higher priority
   - Decimal points allow for fine-grained ordering (e.g., 1.1, 1.2)
   - Default priority is 0 for notifications without explicit priority

2. **Display Order and Queue Behavior**:
   - Notifications are sorted by priority in descending order
   - Higher priority notifications (higher numbers) appear first
   - When a higher priority notification appears:
     - Current notification is forcibly hidden
     - Higher priority notification is displayed
     - Hidden notification is queued and will be shown again after higher priority notification is closed
   - For notifications with the same priority:
     - The most recently added notification will be displayed first
     - This ensures that newer notifications of equal priority take precedence over older ones

3. **Toast Notifications**:
   - Toasts are always displayed regardless of priority
   - They don't participate in the notification queue
   - Each new toast replaces the previous one
   - Toasts have their own display system separate from regular notifications
