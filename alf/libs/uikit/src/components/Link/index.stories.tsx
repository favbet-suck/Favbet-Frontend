import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Link } from './index';

const meta: Meta<typeof Link> = {
  title: 'Design System 2.0 / Link',
  component: Link,
  tags: [],
  argTypes: {
    children: {
      control: 'text',
      description: 'Link text content',
      defaultValue: 'Link text'
    },
    Component: {
      control: false,
      description: 'Component to render the link (e.g. RouterLink)',
      defaultValue: 'a'
    },
    to: {
      control: 'text',
      description: 'Link destination URL',
      defaultValue: '#'
    },
    intent: {
      control: 'select',
      options: ['primary', 'secondary'],
      description: 'Link style variant',
      defaultValue: 'primary'
    },
    className: {
      control: 'text',
      description: 'Additional CSS class name',
      defaultValue: ''
    },
    target: {
      control: 'text',
      description: 'Link target attribute',
      defaultValue: ''
    },
    color: {
      control: 'text',
      description: 'Link text color'
    },
    breed: {
      control: 'select',
      options: ['B', 'R', 'RU', 'BU'],
      description: 'Text font weight variant'
    },
    size: {
      control: 'select',
      options: ['s', 'l', '2xs', 'xs', 'm', 'xl', '2xl', '3xl', '4xl'],
      description: 'Text size variant'
    },
    onClick: {
      control: false,
      description: 'Click handler function'
    }
  },
  parameters: {
    controls: {
      expanded: true
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Link text',
    Component: 'a',
    to: '#',
    intent: 'primary',
    className: '',
    target: '',
    color: undefined,
    breed: undefined,
    size: undefined
  },
  name: 'Link'
};
