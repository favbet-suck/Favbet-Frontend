import type { ArgTypes, Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { AlertNotification, AlertNotificationProps } from './index';

const argTypes: Partial<ArgTypes<AlertNotificationProps>> = {
  message: {
    control: { type: 'text' },
    description: 'Alert message content'
  },
  type: {
    control: { type: 'select' },
    options: [undefined, 'info', 'warning', 'error', 'success'],
    description: 'Alert type that determines the visual style'
  },
  isWithIcon: {
    control: { type: 'boolean' },
    description: 'Whether to show the type icon'
  },
  iconSize: {
    control: { type: 'select' },
    options: [undefined, 'xs', 's', 'm', 'l'],
    description: 'Size of the type icon'
  },
  crossIconSize: {
    control: { type: 'select' },
    options: [undefined, 'xs', 's', 'm', 'l'],
    description: 'Size of the close icon'
  },
  fontSize: {
    control: { type: 'select' },
    options: [undefined, 'xs', 's', 'm', 'l'],
    description: 'Size of the message text'
  },
  breed: {
    control: { type: 'select' },
    options: [undefined, 'B', 'R', 'RU', 'BU'],
    description: 'Text breed (Regular, Regular Uppercase, Bold, Bold Uppercase)'
  },
  iconColor: {
    control: { type: 'text' },
    description: 'Color of the type icon (CSS variable name without -- prefix)'
  },
  closeIconColor: {
    control: { type: 'text' },
    description: 'Color of the close icon (CSS variable name without -- prefix)'
  },
  'data-role': {
    control: { type: 'text' },
    description: 'Data attribute for testing and identification purposes'
  },
  onClose: {
    control: { disable: true }
  },
  onMouseEnter: {
    control: { disable: true }
  },
  onMouseLeave: {
    control: { disable: true }
  },
  classNames: {
    control: { disable: true }
  },
  styles: {
    control: { disable: true }
  },
  customCrossIconStyles: {
    control: { disable: true }
  }
};

const argTypesWithoutControl = Object.entries(argTypes).reduce(
  (acc, [key, value]) => ({
    ...acc,
    [key]: {
      ...value,
      control: false
    }
  }),
  {}
);

const meta: Meta<typeof AlertNotification> = {
  title: 'Design System 2.0 / Alert Notification',
  component: AlertNotification,
  parameters: {
    docs: {
      description: {
        component: `
The Alert Notification component is used to display important messages to users. It can show different types of alerts (info, warning, error, success) with appropriate styling and icons.

## Features
- Multiple alert types (info, warning, error, success)
- Customizable icons and colors
- Close button functionality
- Configurable text styles and sizes
- Mouse event handlers

## Types
- **Info**: Used for general information
- **Warning**: Used for cautionary messages
- **Error**: Used for error messages
- **Success**: Used for success messages

## Usage
\`\`\`tsx
import { AlertNotification } from '@namespace/uikit';

<AlertNotification
  message="Your action was successful"
  type="success"
  isWithIcon={true}
  onClose={() => console.log('Alert closed')}
/>
\`\`\`

## Props
- \`message\`: The text content of the alert
- \`type\`: The type of alert ('info' | 'warning' | 'error' | 'success')
- \`isWithIcon\`: Whether to show the type icon
- \`iconSize\`: Size of the type icon ('xs' | 's' | 'm' | 'l')
- \`crossIconSize\`: Size of the close icon ('xs' | 's' | 'm' | 'l')
- \`fontSize\`: Size of the message text ('xs' | 's' | 'm' | 'l')
- \`breed\`: Text style ('B' | 'R' | 'RU' | 'BU')
- \`iconColor\`: Color of the type icon
- \`closeIconColor\`: Color of the close icon
- \`onClose\`: Callback function when the alert is closed
        `
      }
    },
    controls: {
      expanded: true
    }
  },
  argTypes
};

export default meta;

type Story = StoryObj<typeof AlertNotification>;

export const Default: Story = {
  render: (args) => (
    <Box style={{ height: 50 }}>
      <AlertNotification {...args} onClose={() => alert('close')} />
    </Box>
  ),
  args: {
    message: 'Alert message',
    type: 'info',
    isWithIcon: true,
    iconSize: 's',
    crossIconSize: 'xs',
    fontSize: 's',
    breed: 'R',
    iconColor: 'txt_color_4',
    closeIconColor: 'txt_color_4'
  },
  name: 'Alert Notification'
};

export const AlertNotificationTypesInfo: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box style={{ height: 50 }}>
      <AlertNotification message="Info alert" type="info" />
    </Box>
  )
};

export const AlertNotificationTypesError: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box style={{ height: 50 }}>
      <AlertNotification message="Error alert" type="error" />
    </Box>
  )
};

export const AlertNotificationTypesSuccess: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box style={{ height: 50 }}>
      <AlertNotification message="Success alert" type="success" />
    </Box>
  )
};

export const AlertNotificationTypesWarning: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box style={{ height: 50 }}>
      <AlertNotification message="Warning alert" type="warning" />
    </Box>
  )
};
