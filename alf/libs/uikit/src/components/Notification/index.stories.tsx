import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { Notification } from './index';

const argTypes = {
  message: {
    control: 'text',
    description: 'The message to display in the notification'
  },
  buttonLabel: {
    control: 'text',
    description: 'Label for the optional action button'
  },
  onClick: {
    action: 'onClick',
    description: 'Callback when button is clicked'
  },
  onClose: {
    action: 'onClose',
    description: 'Callback when close icon is clicked'
  },
  className: {
    control: 'text',
    description: 'Custom class name for the notification'
  },
  'data-role': {
    control: 'text',
    description: 'Data role attribute for testing'
  },
  classNames: {
    control: false,
    description: 'Custom class names for internal elements'
  }
} as const;

const meta: Meta<typeof Notification> = {
  title: 'Design System 2.0 / Notification',
  component: Notification,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A notification component that displays messages with optional action buttons.

## Features
- Message display with customizable text
- Optional action button
- Close button
- Custom styling support
- Data role attributes for testing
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
type Story = StoryObj<typeof Notification>;

export const Default: Story = {
  args: {
    message: 'Simple notification',
    onClose: () => {}
  },
  render: (args) => (
    <Box style={{ height: 100 }}>
      <Notification {...args} />
    </Box>
  ),
  name: 'Notification'
};
