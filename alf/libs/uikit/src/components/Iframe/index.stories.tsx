import type { Meta, StoryObj } from '@storybook/react';
import { Iframe } from './index';

const meta: Meta<typeof Iframe> = {
  title: 'Design System 2.0/Iframe',
  component: Iframe,

  parameters: {
    controls: {
      expanded: true
    },
    docs: {
      description: {
        component:
          'The Iframe component is used to embed external web pages within your application. It provides a secure and controlled way to display content from other sources.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    src: {
      control: 'text',
      description: 'The URL of the page to embed',
      table: {
        type: { summary: 'string' }
      }
    },
    title: {
      control: 'text',
      description:
        'The title of the iframe, used for accessibility and SEO purposes',
      table: {
        type: { summary: 'string' }
      }
    },
    content: {
      control: false
    },
    frameRef: {
      control: false
    },
    className: {
      control: false
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    src: 'https://favbet.com',
    title: 'Favbet'
  },
  name: 'Iframe'
};
