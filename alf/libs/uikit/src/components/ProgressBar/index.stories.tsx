import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { ProgressBar } from './index';

const argTypes = {
  currentValue: {
    control: { type: 'number', min: 0 },
    description: 'Current progress value'
  },
  totalValue: {
    control: { type: 'number', min: 0 },
    description: 'Total value to calculate progress percentage'
  },
  containerColor: {
    control: 'text',
    description: 'Background color for the progress bar container'
  },
  progressColor: {
    control: 'text',
    description: 'Color for the progress bar'
  },
  isReversed: {
    control: 'boolean',
    description: 'Whether to reverse the progress bar direction'
  },
  classNames: {
    control: false,
    description: 'Custom class names for styling'
  }
} as const;

const meta: Meta<typeof ProgressBar> = {
  title: 'Design System 2.0 / ProgressBar',
  component: ProgressBar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A progress bar component that displays progress as a percentage.

## Features
- Visual representation of progress
- Customizable colors
- Reversible direction
- Custom styling support
- RTL support

## Color Examples
- Container colors: 'po_bg_color_2', 'bg_color_7', 'bg_color_8'
- Progress colors: 'accent_color_1', 'accent_color_2', 'accent_color_3'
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
type Story = StoryObj<typeof ProgressBar>;

export const Default: Story = {
  args: {
    currentValue: 2,
    totalValue: 10,
    containerColor: 'po_bg_color_2',
    progressColor: 'accent_color_2',
    isReversed: false
  },
  name: 'ProgressBar'
};
