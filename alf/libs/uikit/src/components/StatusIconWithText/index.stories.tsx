import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { STATUSES } from '../StatusIcon/constants';
import { StatusIconWithText } from './index';

import styles from './index.module.css';

const argTypes = {
  status: {
    control: 'select',
    options: STATUSES,
    description: 'Status type that determines the icon color'
  },
  label: {
    control: 'text',
    description: 'Text label to display next to the status icon'
  },
  fontStatusConfig: {
    control: 'object',
    description: 'Configuration for the text styling'
  },
  className: {
    control: 'text',
    description: 'Custom class name for the component'
  },
  style: {
    control: 'object',
    description: 'Custom styles for the component'
  }
} as const;

const meta: Meta<typeof StatusIconWithText> = {
  title: 'Design System 2.0 / StatusIconWithText',
  component: StatusIconWithText,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A component that combines a status icon with a text label.

## Features
- Status icon with color coding
- Customizable text label
- Text styling options
- Flexible layout

## Text Styling Options
- Size: 's' | 'm' | 'l'
- Weight: 'R' | 'B' | 'RU' | 'BU'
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
type Story = StoryObj<typeof StatusIconWithText>;

export const Default: Story = {
  args: {
    status: 'completed',
    label: 'Completed',
    fontStatusConfig: {
      fontStatusSize: 's',
      fontStatusWeight: 'R'
    },
    style: { margin: 'var(--b-spacing-s)' }
  },
  render: (args) => (
    <Box
      direction="column"
      style={{ width: '100%', height: '100px', background: '#ffffff' }}
      className={styles.statusIconWithTextWrapper}
    >
      <StatusIconWithText {...args} />
    </Box>
  ),
  name: 'StatusIconWithText'
};
