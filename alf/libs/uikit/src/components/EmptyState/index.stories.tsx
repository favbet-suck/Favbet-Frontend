import type { Meta, StoryObj } from '@storybook/react';
import { EmptyState } from './index';

const meta: Meta<typeof EmptyState> = {
  title: 'Design System 2.0 / EmptyState',
  component: EmptyState,
  argTypes: {
    text: {
      control: 'text',
      description: 'Main text of the empty state'
    },
    subText: {
      control: 'text',
      description: 'Secondary text below the main text'
    },
    linkText: {
      control: 'text',
      description: 'Text for the link'
    },
    linkPath: {
      control: 'text',
      description: 'Path for the link'
    },
    imgName: {
      control: 'text',
      description: 'Name of the image to display'
    },
    imgSize: {
      control: 'number',
      description: 'Size of the image in pixels'
    },
    dataRolePrefix: {
      control: 'text',
      description: 'Prefix for data-role attribute'
    },
    Link: {
      control: false,
      description: 'Link component to use for navigation'
    },
    image: {
      control: false
    },
    classNames: {
      control: false
    }
  },
  parameters: {
    controls: {
      expanded: true
    },
    docs: {
      description: {
        component: `
EmptyState component is used to display a message when there is no data to show.

## Usage

\`\`\`tsx
import { EmptyState } from '@namespace/uikit';

const MyComponent = () => {
  return (
    <EmptyState
      text="No data available"
      subText="Try adjusting your search or filter"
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
type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {
  args: {
    text: 'No data available',
    subText:
      "Try adjusting your search or filter to find what you're looking for",
    linkText: 'Go to Home',
    linkPath: '/',
    imgName: 'general/looking_for',
    imgSize: 64,
    dataRolePrefix: '',
    Link: ({ children, to, className }) => (
      <a
        href={to}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    )
  },
  name: 'EmptyState'
};
