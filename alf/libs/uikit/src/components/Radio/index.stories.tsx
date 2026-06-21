import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Radio } from './index';

const meta: Meta<typeof Radio> = {
  title: 'Design System 2.0 / Radio',
  component: Radio,
  tags: ['autodocs'],
  parameters: {
    controls: {
      expanded: true
    }
  },
  argTypes: {
    checked: {
      control: { type: 'boolean' },
      description: 'Whether the radio button is checked'
    },
    size: {
      control: { type: 'select' },
      options: ['s', 'm'],
      description: 'Controls the radio button dimensions'
    },
    disabled: {
      control: { type: 'boolean' },
      description:
        'When true, prevents user interaction and applies disabled styling'
    },
    label: {
      control: { type: 'text' },
      description: 'Text label for the radio button'
    },
    value: {
      control: { type: 'text' },
      description: 'Value of the radio button'
    },
    name: {
      control: { type: 'text' },
      description: 'Name attribute for the radio button group'
    }
  }
};

export default meta;
type Story = StoryObj<typeof Radio>;

export const Default: Story = {
  args: {
    size: 'm',
    disabled: false,
    label: 'Radio button',
    value: 'radio1',
    name: 'radio-group',
    checked: false
  },
  name: 'Radio'
};
