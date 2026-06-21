import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import { GridItem } from './index';

const meta: Meta<typeof GridItem> = {
  title: 'Design System 2.0 / GridItem',
  component: GridItem,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof meta>;

const style = { marginRight: 'var(--b-spacing-xs)' };

const GridItemWrapper = (args: Parameters<typeof GridItem>[0]) => {
  return (
    <Box>
      <GridItem {...args} />
    </Box>
  );
};

export const Default: Story = {
  args: {
    text: 'Grid Item',
    iconName: 'icons/general/item/list',
    size: 'xs',
    actionType: 'color1',
    count: 0,
    isPinned: false,
    isActive: false
  },
  argTypes: {
    text: {
      control: 'text',
      description: 'Text content of the grid item'
    },
    iconName: {
      control: 'text',
      description: 'Name of the icon to display'
    },
    size: {
      control: 'select',
      options: ['xs', 's', 'm', 'l'],
      description: 'Size variant of the grid item'
    },
    actionType: {
      control: 'select',
      options: ['color1', 'color2', 'color3'],
      description: 'Color variant of the grid item'
    },
    count: {
      control: { type: 'number', min: 0 },
      description: 'Optional counter number to display'
    },
    isPinned: {
      control: 'boolean',
      description: 'Whether the item is pinned'
    },
    isActive: {
      control: 'boolean',
      description: 'Whether the item is active'
    },
    to: {
      control: 'text',
      description: 'Optional link destination'
    },
    component: {
      control: false
    },
    overlayContent: {
      control: false
    },
    style: {
      control: false
    },
    Image: {
      control: false
    }
  },
  parameters: {
    controls: {
      expanded: true
    }
  },
  render: (args) => <GridItemWrapper {...args} />,
  name: 'GridItem'
};

export const WithCounterAndPin: Story = {
  render: () => (
    <Box>
      <GridItem
        style={style}
        text="Grid Item"
        iconName="icons/general/item/list"
        size="xs"
        actionType="color1"
        count={5}
        isPinned={true}
        isActive={false}
      />
    </Box>
  )
};

export const ActiveWithColor2: Story = {
  render: () => (
    <Box>
      <GridItem
        style={style}
        text="Grid Item"
        iconName="icons/general/item/list"
        size="xs"
        actionType="color2"
        count={5}
        isPinned={true}
        isActive={true}
      />
    </Box>
  )
};

export const WithIcon: Story = {
  render: () => (
    <Box>
      <GridItem style={style} text="Without Icon" />
      <GridItem
        style={style}
        text="With Icon"
        iconName="icons/general/item/list"
      />
    </Box>
  )
};

export const WithCount: Story = {
  render: () => (
    <Box>
      <GridItem
        style={style}
        text="Without Counter"
        iconName="icons/general/item/list"
      />
      <GridItem
        style={style}
        text="With Counter"
        iconName="icons/general/item/list"
        count={44}
      />
    </Box>
  )
};

export const Pined: Story = {
  render: () => (
    <Box>
      <GridItem
        style={style}
        text="Not Pined"
        iconName="icons/general/item/list"
      />
      <GridItem
        style={style}
        text="Pined"
        iconName="icons/general/item/list"
        isPined={true}
      />
    </Box>
  )
};

export const Active: Story = {
  render: () => (
    <Box>
      <GridItem
        style={style}
        text="Inactive"
        iconName="icons/general/item/list"
        count={44}
        isPined={true}
      />
      <GridItem
        style={style}
        text="Active"
        iconName="icons/general/item/list"
        count={44}
        isPined={true}
        isActive={true}
      />
    </Box>
  )
};

export const ActionTypes: Story = {
  render: () => (
    <Box direction="column">
      <Box>
        <GridItem
          style={style}
          text="Color1"
          actionType="color1"
          iconName="icons/general/item/list"
          count={44}
          isPined={true}
        />
        <GridItem
          style={style}
          text="Color1 Active"
          actionType="color1"
          iconName="icons/general/item/list"
          count={44}
          isPined={true}
          isActive={true}
        />
      </Box>
      <Box style={{ marginTop: 'var(--b-spacing-xs)' }}>
        <GridItem
          style={style}
          text="Color2"
          actionType="color2"
          iconName="icons/general/item/list"
          count={44}
          isPined={true}
        />
        <GridItem
          style={style}
          text="Color2 Active"
          actionType="color2"
          iconName="icons/general/item/list"
          count={44}
          isPined={true}
          isActive={true}
        />
      </Box>
    </Box>
  )
};

export const Sizes: Story = {
  render: () => (
    <Box>
      <GridItem
        style={style}
        text="Size XS"
        iconName="icons/general/item/list"
        count={44}
        isPined={true}
        size="xs"
      />
      <GridItem
        style={style}
        text="Size S"
        iconName="icons/general/item/list"
        count={44}
        isPined={true}
        size="s"
      />
      <GridItem
        style={style}
        text="Size M"
        iconName="icons/general/item/list"
        count={44}
        isPined={true}
        size="m"
      />
      <GridItem
        style={style}
        text="Size L"
        iconName="icons/general/item/list"
        count={44}
        isPined={true}
        size="l"
      />
    </Box>
  )
};
