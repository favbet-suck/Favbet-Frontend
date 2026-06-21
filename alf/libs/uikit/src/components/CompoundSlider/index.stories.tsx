import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { CompoundSlider } from './index';

const meta: Meta<typeof CompoundSlider> = {
  title: 'Design System 2.0 / CompoundSlider',
  component: CompoundSlider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A compound slider component that provides a range selection interface with multiple handles.

## Features
- Multiple handles for range selection
- Customizable domain (min/max values)
- Step size control
- Different modes for handle behavior
- Custom styling support
        `
      }
    },
    controls: {
      expanded: true
    }
  },
  argTypes: {
    domain: {
      control: 'object',
      description: 'The range of values for the slider [min, max]'
    },
    defaultValues: {
      control: 'object',
      description: 'Initial values for the slider handles'
    },
    onUpdate: {
      action: 'onUpdate',
      description: 'Callback when slider values change'
    },
    mode: {
      control: 'select',
      options: [1, 2, 3],
      description:
        'Mode for handle behavior (1: push, 2: allow crossing, 3: prevent crossing)'
    },
    step: {
      control: 'number',
      description: 'Step size for the slider'
    },
    className: {
      control: 'text',
      description: 'Custom CSS class name'
    }
  }
};

export default meta;
type Story = StoryObj<typeof CompoundSlider>;

export const Default: Story = {
  render: (args) => (
    <Box padding="m 0 0 0">
      <CompoundSlider {...args} />
    </Box>
  ),
  args: {
    domain: [0, 200],
    defaultValues: [10, 190],
    mode: 2,
    step: 1
  },
  name: 'CompoundSlider'
};

export const SingleHandle: Story = {
  render: (args) => (
    <Box padding="m 0 0 0">
      <CompoundSlider {...args} />
    </Box>
  ),
  args: {
    domain: [0, 100],
    defaultValues: [50],
    mode: 2,
    step: 1
  }
};

export const SmallRange: Story = {
  render: (args) => (
    <Box padding="m 0 0 0">
      <CompoundSlider {...args} />
    </Box>
  ),
  args: {
    domain: [0, 10],
    defaultValues: [2, 8],
    mode: 2,
    step: 0.5
  }
};

export const PreventCrossing: Story = {
  render: (args) => (
    <Box padding="m 0 0 0">
      <CompoundSlider {...args} />
    </Box>
  ),
  args: {
    domain: [0, 200],
    defaultValues: [50, 150],
    mode: 3,
    step: 1
  }
};
