import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { TextArea } from './index';

const meta: Meta<typeof TextArea> = {
  title: 'Design System 2.0 / TextArea',
  component: TextArea,
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'The value of the textarea'
    },
    onChange: {
      action: 'changed',
      description: 'Callback when the value changes'
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text when the textarea is empty'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the textarea is disabled'
    },
    size: {
      control: 'select',
      options: ['s', 'm'],
      description: 'Size of the textarea'
    },
    resize: {
      control: 'select',
      options: ['none', 'vertical', 'horizontal'],
      description: 'Resize behavior of the textarea'
    },
    intent: {
      control: 'select',
      options: ['default', 'error', 'success'],
      description: 'Visual intent of the textarea'
    },
    isFullFieldBorder: {
      control: 'boolean',
      description: 'Whether to show a full border around the textarea'
    },
    className: {
      control: 'text',
      description: 'Additional CSS class name for the textarea'
    },
    wrapperClassName: {
      control: 'text',
      description: 'Additional CSS class name for the wrapper'
    },
    bottomElement: {
      control: false
    }
  },
  parameters: {
    controls: {
      expanded: true
    }
  }
};

export default meta;
type Story = StoryObj<typeof TextArea>;

export const Default: Story = {
  render: (args) => <TextArea {...args} />,
  args: {
    placeholder: 'Enter your message',
    disabled: false,
    size: 's',
    resize: 'none',
    intent: 'default',
    isFullFieldBorder: false
  },
  name: 'TextArea'
};
