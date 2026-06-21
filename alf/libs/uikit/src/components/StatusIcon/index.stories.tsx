import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { STATUSES } from './constants';
import { StatusIcon } from './index';

const argTypes = {
  status: {
    control: 'select',
    options: STATUSES,
    description: 'Status type that determines the icon color'
  },
  className: {
    control: 'text',
    description: 'Custom class name for the icon'
  },
  style: {
    control: 'object',
    description: 'Custom styles for the icon'
  }
} as const;

const meta: Meta<typeof StatusIcon> = {
  title: 'Design System 2.0 / StatusIcon',
  component: StatusIcon,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A status icon component that displays different states with corresponding colors.

## Features
- Multiple status types
- Customizable styling
- Color-coded states

## Status Types and Colors
- Success (green): completed, win, Win
- Error (red): canceled, lose, Lost
- Info (blue): pending, undefined, Undefined
- Warning (yellow): bet, refund, return, Cancel, Return
- Special states:
  - bonusWin: odd up color
  - freespin: freespin color
  - cashout: favorite color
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
type Story = StoryObj<typeof StatusIcon>;

export const Default: Story = {
  args: {
    status: 'completed',
    style: { margin: 'var(--b-spacing-s)' }
  },
  render: (args) => (
    <Box
      direction="column"
      style={{ width: '100%', height: '100px', background: '#ffffff' }}
    >
      <StatusIcon {...args} />
    </Box>
  ),
  name: 'StatusIcon'
};
