import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { SuccessTextComponent } from './index';

const meta: Meta<typeof SuccessTextComponent> = {
  title: 'Design System 2.0 / SuccessTextComponent',
  component: SuccessTextComponent,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'The success message to display',
      defaultValue: 'Operation completed successfully'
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

const SuccessTextWrapper = (
  args: Parameters<typeof SuccessTextComponent>[0]
) => {
  return (
    <Box
      style={{
        width: '100%',
        maxWidth: '600px',
        background: 'white',
        padding: '20px'
      }}
    >
      <SuccessTextComponent {...args} />
    </Box>
  );
};

export const Default: Story = {
  args: {
    text: 'Operation completed successfully'
  },
  render: (args) => <SuccessTextWrapper {...args} />,
  name: 'SuccessTextComponent'
};
