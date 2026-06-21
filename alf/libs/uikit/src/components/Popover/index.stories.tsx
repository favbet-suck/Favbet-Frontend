import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { Popover } from './index';

const meta: Meta<typeof Popover> = {
  title: 'Design System 2.0 / Popover',
  component: Popover,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof Popover>;

const DefaultComponent = () => (
  <Box style={{ height: 200 }}>
    <Popover
      trigger={
        <Box
          align="center"
          justify="center"
          style={{
            background: 'var(--bg_color_1)',
            color: 'var(--txt_color_4)',
            width: 90,
            height: 90
          }}
        >
          Trigger
        </Box>
      }
      content={
        <Box
          align="center"
          justify="center"
          style={{
            background: 'var(--bg_color_2)',
            color: 'var(--txt_color_4)',
            width: 90,
            height: 90
          }}
        >
          Content
        </Box>
      }
    />
  </Box>
);

const ControlledOutsideComponent = () => {
  const [isOpenExternal, setIsOpenExternal] = useState(false);
  return (
    <Box style={{ height: 200 }}>
      <Popover
        trigger={
          <Box
            align="center"
            justify="center"
            style={{
              background: 'var(--color_2)',
              color: 'var(--color_1)',
              width: 90,
              height: 90
            }}
          >
            Trigger
          </Box>
        }
        content={
          <Box
            align="center"
            justify="center"
            style={{
              background: 'var(--color_4)',
              color: 'var(--color_1)',
              width: 90,
              height: 90
            }}
          >
            Content
          </Box>
        }
        setIsOpenExternal={setIsOpenExternal}
        isOpenExternal={isOpenExternal}
      />
    </Box>
  );
};

export const Default: Story = {
  render: () => <DefaultComponent />
};

export const ControlledOutside: Story = {
  render: () => <ControlledOutsideComponent />
};
