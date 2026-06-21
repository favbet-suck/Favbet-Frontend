import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { Menu } from './index';

const argTypes = {
  items: {
    control: 'object',
    description: 'Array of menu items with nested structure'
  },
  isTop: {
    control: 'boolean',
    description: 'Whether the menu is a top-level menu'
  },
  className: {
    control: 'text',
    description: 'Custom class name for the menu'
  },
  NavLink: {
    control: false
  }
} as const;

const meta: Meta<typeof Menu> = {
  title: 'Design System 2.0 / Menu',
  component: Menu,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A menu component that displays a hierarchical list of navigation items.

## Features
- Hierarchical menu structure with nested items
- Support for navigation links
- Expandable/collapsible submenus
- Custom styling support
- Active state handling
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
type Story = StoryObj<typeof Menu>;

const menuItems = [
  {
    title: 'Payments',
    link: 'payments',
    items: [
      {
        title: 'Deposit Neteller',
        link: 'deposit-neteller',
        items: [
          {
            title: 'Deposit Neteller Sub page',
            link: 'deposit-skrill'
          },
          {
            title: 'Deposit Neteller Sub page 2',
            link: 'deposit-skrill'
          }
        ]
      }
    ]
  },
  {
    title: 'Deposit Skrill',
    link: 'deposit-skrill'
  },
  {
    title: 'Deposit Visa/MasterCard',
    link: 'deposit-safecharge'
  }
];

export const Default: Story = {
  args: {
    items: menuItems,
    isTop: false,
    NavLink: ({ children }) => <Box padding="s">{children}</Box>
  },
  render: (args) => (
    <Box
      padding="ms"
      style={{ width: '100%', height: '500px', background: '#ffffff' }}
    >
      <Menu {...args} />
    </Box>
  ),
  name: 'Menu'
};
