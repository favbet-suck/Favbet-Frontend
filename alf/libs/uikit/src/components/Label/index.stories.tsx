import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { Label } from './index';

const meta: Meta<typeof Label> = {
  title: 'Design System 2.0 / Label',
  component: Label,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'The content to be displayed inside the label'
    },
    htmlFor: {
      control: 'text',
      description: 'ID of the form element the label is associated with'
    },
    className: {
      control: 'text',
      description: 'Additional CSS class name'
    }
  },
  parameters: {
    controls: {
      expanded: true
    },
    docs: {
      description: {
        component: `
Label component is used to provide a text label for form elements and other UI components.

## Usage

\`\`\`tsx
import { Label } from '@namespace/uikit';

const MyForm = () => {
  return (
    <form>
      <Label htmlFor="username">Username</Label>
      <input id="username" type="text" />
    </form>
  );
};
\`\`\`

## Props

- \`children\`: The content to be displayed inside the label. Can be text or other React elements.
- \`htmlFor\`: ID of the form element the label is associated with.
- \`className\`: Additional CSS class name for custom styling.
`
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = {
  render: (args) => {
    return (
      <Box
        padding="ms"
        style={{ width: '100%', height: '500px', background: '#ffffff' }}
      >
        <Label {...args} />
      </Box>
    );
  },
  args: {
    htmlFor: 'input-1',
    children: 'Label Default'
  },
  name: 'Label'
};
