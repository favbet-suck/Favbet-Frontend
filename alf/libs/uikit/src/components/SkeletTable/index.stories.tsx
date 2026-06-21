import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { SkeletTable } from './index';

const meta: Meta<typeof SkeletTable> = {
  title: 'Design System 2.0 / SkeletTable',
  component: SkeletTable,
  tags: ['autodocs'],
  argTypes: {
    skeletItems: {
      control: { type: 'number', min: 1, max: 20 },
      description: 'Number of skeleton items to display',
      defaultValue: 5
    },
    withoutWrapper: {
      control: 'boolean',
      description: 'Whether to render items without wrapper',
      defaultValue: false
    },
    classNames: {
      control: 'object',
      description: 'Custom class names for wrapper and items',
      defaultValue: {
        classNameWrapper: '',
        classNameItem: ''
      }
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

const SkeletTableWrapper = (args: Parameters<typeof SkeletTable>[0]) => {
  return (
    <Box
      style={{
        width: '100%',
        maxWidth: '800px',
        background: 'white',
        padding: '20px'
      }}
    >
      <SkeletTable {...args} />
    </Box>
  );
};

export const Default: Story = {
  args: {
    skeletItems: 5,
    withoutWrapper: false,
    classNames: {
      classNameWrapper: '',
      classNameItem: ''
    }
  },
  render: (args) => <SkeletTableWrapper {...args} />,
  name: 'SkeletTable'
};
