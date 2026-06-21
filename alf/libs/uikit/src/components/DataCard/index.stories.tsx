import type { Meta, StoryObj } from '@storybook/react';
import { DataCard } from './index';

const meta: Meta<typeof DataCard> = {
  title: 'Design System 2.0 / DataCard',
  component: DataCard,
  tags: ['autodocs'],
  argTypes: {
    header: {
      control: 'text',
      description: 'Header content of the card'
    },
    content: {
      control: 'text',
      description: 'Main content of the card'
    },
    footer: {
      control: 'text',
      description: 'Footer content of the card'
    },
    onClick: {
      action: 'clicked',
      description: 'Click handler for the card'
    },
    'data-role': {
      control: 'text',
      description: 'Data role attribute for testing'
    },
    children: {
      control: false
    },
    className: {
      control: 'text',
      description: 'Additional CSS class name for the card'
    },
    commonStyle: {
      control: 'text',
      description: 'Common style class to apply to all card sections'
    },
    classNames: {
      control: 'object',
      description: 'Custom class names for different parts of the card'
    }
  },
  parameters: {
    controls: {
      expanded: true
    },
    docs: {
      description: {
        component: `
A versatile card component that can display content in a structured layout with header, content, and footer sections.

## Features
- Flexible layout with header, content, and footer sections
- Customizable styling for each section
- Click handler support
- Data role attribute for testing
- Consistent styling with the design system

## Usage

\`\`\`tsx
import { DataCard } from '@namespace/uikit';

const MyComponent = () => {
  return (
    <DataCard
      header="Card Header"
      content="Main content goes here"
      footer="Card Footer"
    />
  );
};
\`\`\`
        `
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof DataCard>;

export const Default: Story = {
  args: {
    header: '',
    content: 'Content',
    footer: ''
  },
  name: 'DataCard'
};
