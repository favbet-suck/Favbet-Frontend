import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { SliderItems } from './index';

const defaultItems = [
  { label: 'Item 1', id: '1', isActive: false },
  { label: 'Item 2', id: '2', isActive: false },
  { label: 'Item 3', id: '3', isActive: true },
  { label: 'Item 4', id: '4', isActive: false },
  { label: 'Item 5', id: '5', isActive: false },
  { label: 'Item 6', id: '6', isActive: false }
];

const meta: Meta<typeof SliderItems> = {
  title: 'Design System 2.0 / SliderItems',
  component: SliderItems,
  tags: ['autodocs'],
  argTypes: {
    isDesktop: {
      control: 'boolean',
      description: 'Controls whether the slider is in desktop mode',
      defaultValue: true
    },
    isButtonsEnabled: {
      control: 'boolean',
      description: 'Controls whether navigation buttons are enabled',
      defaultValue: true
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

const SliderItemsWrapper = ({
  isDesktop = true,
  isButtonsEnabled = true
}: {
  isDesktop?: boolean;
  isButtonsEnabled?: boolean;
}) => {
  const [items, setItems] = useState(defaultItems);

  const handleItemClick = (clickedId: string) => {
    setItems(
      items.map((item) => ({
        ...item,
        isActive: item.id === clickedId
      }))
    );
  };

  return (
    <Box direction="column" style={{ maxWidth: '400px', overflow: 'hidden' }}>
      <SliderItems isDesktop={isDesktop} isButtonsEnabled={isButtonsEnabled}>
        {items.map(({ label, id, isActive }) => (
          <span
            key={id}
            onClick={() => handleItemClick(id)}
            style={{
              padding: '10px 20px',
              margin: '0 5px',
              backgroundColor: isActive ? 'red' : 'white',
              cursor: 'pointer',
              userSelect: 'none'
            }}
          >
            {label}
          </span>
        ))}
      </SliderItems>
    </Box>
  );
};

export const Default: Story = {
  args: {
    isDesktop: true,
    isButtonsEnabled: true,
    children: defaultItems.map(({ label, id, isActive }) => (
      <span
        key={id}
        style={{
          padding: '10px 20px',
          margin: '0 5px',
          backgroundColor: isActive ? 'red' : 'white'
        }}
      >
        {label}
      </span>
    ))
  },
  render: (args) => <SliderItemsWrapper {...args} />,
  name: 'SliderItems'
};
