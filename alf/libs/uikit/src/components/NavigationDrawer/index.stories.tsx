import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { AText } from '../AText';
import { NavigationDrawer } from './index';

import styles from './stories.module.css';

const meta: Meta<typeof NavigationDrawer> = {
  title: 'Design System 2.0 / NavigationDrawer',
  component: NavigationDrawer,
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Title content of the drawer'
    },
    body: {
      control: 'text',
      description: 'Main content of the drawer'
    },
    footer: {
      control: 'text',
      description: 'Footer content of the drawer'
    },
    onClose: {
      action: 'closed',
      description: 'Callback function when close button is clicked'
    },
    classNames: {
      control: false,
      description: 'Custom class names for different parts of the drawer'
    },
    dataRoleSuffix: {
      control: 'text',
      description: 'Suffix for data-role attributes'
    },
    icon: {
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
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Navigation drawer title',
    classNames: {
      wrapper: styles.drawerWrapper,
      title: styles.drawerTitle,
      footer: styles.footer,
      body: styles.body
    },
    body: 'body'
  },
  render: (args) => (
    <NavigationDrawer
      title={<AText color="txt_color_4">{args.title}</AText>}
      classNames={args.classNames}
      body={args.body}
      footer={args.footer}
      onClose={args.onClose}
      dataRoleSuffix={args.dataRoleSuffix}
    />
  ),
  name: 'NavigationDrawer'
};
