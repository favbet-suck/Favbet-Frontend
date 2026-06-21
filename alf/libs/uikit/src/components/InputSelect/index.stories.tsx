import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../../index';
import { InputSelect } from './index';

interface Value {
  title: string;
  value: string;
}

const items: Value[] = [
  {
    title: 'Name 1',
    value: 'Name 1'
  },
  {
    title: 'Name 2',
    value: 'Name 2'
  },
  {
    title: 'Name 3',
    value: 'Name 3'
  }
];

const loadAsyncOptions = (): Promise<Value[]> =>
  new Promise((resolve) => {
    resolve(items);
  });

const meta: Meta<typeof InputSelect> = {
  title: 'Design System 2.0 / InputSelect',
  component: InputSelect,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof InputSelect>;

const AsyncOptionsComponent = () => (
  <Box style={{ height: 500 }}>
    <InputSelect
      loadAsyncOptions={loadAsyncOptions}
      placeholder="Select an option"
      size="s"
      value={items[0]}
    />
  </Box>
);

const StandardOptionsComponent = () => (
  <Box style={{ height: 500 }}>
    <InputSelect placeholder="Select an option" size="m" value={items[1]} />
  </Box>
);

export const AsyncOptions: Story = {
  render: () => <AsyncOptionsComponent />
};

export const StandardOptions: Story = {
  render: () => <StandardOptionsComponent />
};
