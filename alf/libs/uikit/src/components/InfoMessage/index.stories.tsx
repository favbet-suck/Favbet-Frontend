import type { Meta, StoryObj } from '@storybook/react';
import { InfoMessage } from './index';

const meta: Meta<typeof InfoMessage> = {
  title: 'Design System 2.0/InfoMessage',
  component: InfoMessage,
  parameters: {
    controls: {
      expanded: true
    },
    docs: {
      description: {
        component:
          'InfoMessage component displays informational messages with optional icons and customizable styling.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'The content of the message',
      table: {
        type: { summary: 'ReactNode' }
      }
    },
    icon: {
      control: 'select',
      options: [
        'none',
        'icons/general/alert/info',
        'icons/general/alert/success',
        'icons/general/alert/error'
      ],
      description: 'Icon name to display (select "none" to hide the icon)'
    },
    color: {
      control: 'text',
      description: 'Color for the text and icon'
    },
    iconColor: {
      control: 'text',
      description: 'Specific color for the icon (overrides color prop)'
    },
    breed: {
      control: 'select',
      options: ['R', 'RU', 'B', 'BU'],
      description: 'Text breed style',
      table: {
        type: { summary: 'R | RU | B | BU' }
      }
    },
    align: {
      control: 'select',
      options: ['left', 'center', 'right'],
      description: 'Text alignment',
      table: {
        type: { summary: 'left | center | right' }
      }
    },
    size: {
      control: 'select',
      options: ['2xs', 'xs', 's', 'm', 'l', 'xl', '2xl', '3xl', '4xl'],
      description: 'Text size',
      table: {
        type: { summary: '2xs | xs | s | m | l | xl | 2xl | 3xl | 4xl' }
      }
    },
    className: {
      control: 'text',
      description: 'Additional CSS class for the container',
      table: {
        type: { summary: 'string' }
      }
    },
    iconWrapClassName: {
      control: 'text',
      description: 'Additional CSS class for the icon wrapper'
    },
    'data-role': {
      control: 'text',
      description: 'Data role for testing purposes'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'This is an informational message',
    icon: 'icons/general/alert/info',
    color: 'po_txt_color_3',
    iconColor: 'po_txt_color_3'
  },
  name: 'InfoMessage'
};
