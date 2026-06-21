import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { InputCopy } from './index';

const meta: Meta<typeof InputCopy> = {
  title: 'Design System 2.0 / InputCopy',
  component: InputCopy,
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'Value to be copied',
      defaultValue: 'https://example.com'
    },
    tooltipText: {
      control: 'text',
      description: 'Text to show in tooltip after copying',
      defaultValue: 'Copied!'
    },
    tooltipColor: {
      control: 'select',
      options: ['po_txt_color_1', 'po_txt_color_2'],
      description: 'Color of the tooltip text',
      defaultValue: 'po_txt_color_2'
    },
    iconColor: {
      control: 'select',
      options: ['po_txt_color_1', 'po_txt_color_2'],
      description: 'Color of the copy icon',
      defaultValue: 'po_txt_color_1'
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

const InputCopyWrapper = (args: Parameters<typeof InputCopy>[0]) => {
  return (
    <Box padding="ms">
      <InputCopy {...args} />
    </Box>
  );
};

export const Default: Story = {
  args: {
    value: 'https://example.com',
    tooltipText: 'Copied!',
    tooltipColor: 'po_txt_color_2',
    iconColor: 'po_txt_color_1'
  },
  render: (args) => <InputCopyWrapper {...args} />,
  name: 'InputCopy'
};
