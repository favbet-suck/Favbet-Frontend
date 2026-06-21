import type { Meta, StoryObj } from '@storybook/react';
import { EventGroupLabel } from './index';

const meta: Meta<typeof EventGroupLabel> = {
  title: 'Design System 2.0 / EventGroupLabel',
  component: EventGroupLabel,
  argTypes: {
    eventGroup: {
      control: 'select',
      options: ['1', '2', '3'],
      description: 'Event group number (1, 2, or 3)'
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
EventGroupLabel component is used to display event group numbers with different colors.

## Usage

\`\`\`tsx
import { EventGroupLabel } from '@namespace/uikit';

const MyComponent = () => {
  return (
    <EventGroupLabel eventGroup="1" />
  );
};
\`\`\`
`
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof EventGroupLabel>;

export const Default: Story = {
  args: {
    eventGroup: '1',
    className: ''
  },
  name: 'EventGroupLabel'
};
