import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { QRCode } from './index';

const argTypes = {
  value: {
    control: 'text',
    description: 'The value to encode in the QR code'
  },
  size: {
    control: { type: 'number', min: 0 },
    description: 'Size of the QR code in pixels'
  },
  imageSettings: {
    control: 'object',
    description: 'Settings for the center image'
  }
} as const;

const meta: Meta<typeof QRCode> = {
  title: 'Design System 2.0 / QRCode',
  component: QRCode,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A QR code component that generates QR codes with optional center image.

## Features
- Generate QR codes from text or URLs
- Customizable size
- Optional center image
- SVG rendering

## Image Settings Example
\`\`\`js
{
  src: 'https://example.com/image.png',
  width: 30,
  height: 30,
  excavate: true
}
\`\`\`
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
type Story = StoryObj<typeof QRCode>;

export const Default: Story = {
  args: {
    value: 'https://gitlab.betinvest.work/frontend/alf',
    size: 200,
    imageSettings: {
      src: 'https://cdn.icon-icons.com/icons2/2415/PNG/512/gitlab_original_logo_icon_146503.png',
      width: 30,
      height: 30,
      excavate: true
    }
  },
  name: 'QRCode'
};
