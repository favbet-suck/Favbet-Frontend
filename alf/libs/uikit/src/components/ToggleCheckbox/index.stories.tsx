import React, { ChangeEvent, useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { ToggleCheckbox } from './index';

const meta: Meta<typeof ToggleCheckbox> = {
  title: 'Design System 2.0 / ToggleCheckbox',
  component: ToggleCheckbox,
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'Controls the checked state of the checkbox'
    },
    disabled: {
      control: 'boolean',
      description: 'Controls the disabled state of the checkbox'
    },
    onChange: {
      action: 'changed',
      description: 'Callback fired when the checkbox state changes'
    },
    'data-role': {
      control: 'text',
      description: 'Custom data-role attribute for testing'
    },
    className: {
      control: 'text',
      description: 'Additional CSS class name for the checkbox'
    },
    inputRef: {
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
type Story = StoryObj<typeof ToggleCheckbox>;

const ToggleCheckboxStory = ({
  checked: initialChecked,
  onChange,
  ...args
}: React.ComponentProps<typeof ToggleCheckbox>) => {
  const [checked, setChecked] = useState(initialChecked);

  useEffect(() => {
    setChecked(initialChecked);
  }, [initialChecked]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setChecked(e.target.checked);
    onChange?.(e);
  };

  return <ToggleCheckbox {...args} checked={checked} onChange={handleChange} />;
};

export const Default: Story = {
  render: ToggleCheckboxStory,
  args: {
    checked: false,
    disabled: false,
    'data-role': ''
  },
  name: 'ToggleCheckbox'
};
