import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { FiltersSlider } from './index';

interface FilterItem {
  label: string;
  value: number | null;
}

const meta: Meta<typeof FiltersSlider> = {
  title: 'Design System 2.0 / FiltersSlider',
  component: FiltersSlider,
  tags: ['autodocs'],
  argTypes: {
    onChange: {
      action: 'changed',
      description: 'Callback when item is selected'
    },
    transformStep: {
      control: 'text',
      description: 'Step size for slider transformation'
    },
    isButtonsEnabled: {
      control: 'boolean'
    },
    isDesktop: {
      control: 'boolean',
      description: 'Whether to use desktop layout'
    },
    'data-role': {
      control: 'text',
      description: 'Prefix for data-role attributes'
    },
    items: {
      control: false,
      description: 'Array of filter items'
    },
    selectedItems: {
      control: false,
      description: 'Array of selected item IDs'
    }
  },
  parameters: {
    controls: {
      expanded: true
    },
    docs: {
      description: {
        component: `
A horizontal slider component for displaying and selecting filter options.

## Features
- Horizontal scrolling list of filter items
- Support for icons and logos in filter items
- Active state indication
- Desktop and mobile layouts
- Navigation buttons for easy scrolling
- Customizable styling

## Usage

\`\`\`tsx
import { FiltersSlider } from '@namespace/uikit';

const MyComponent = () => {
  const [selectedId, setSelectedId] = useState('');

  return (
    <FiltersSlider
      items={[
        { label: 'All', id: 'all' },
        { label: 'Popular', id: 'popular', icon: 'star' },
        { label: 'New', id: 'new', logo: '/path/to/logo.png' }
      ]}
      selectedItems={[selectedId]}
      onChange={setSelectedId}
      isButtonsEnabled={true}
      isDesktop={true}
    />
  );
};
\`\`\`
        `
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof FiltersSlider>;

const defaultItems: FilterItem[] = [
  { label: 'Все', value: null },
  { value: 1, label: 'Основные' },
  { value: 2, label: 'Голы' },
  { value: 3, label: 'Таймы' },
  { value: 4, label: 'Основные голы' },
  { value: 5, label: 'Голы за тайм' },
  { value: 6, label: 'Таймы зa голы' }
];

export const Default: Story = {
  render: function Render(args) {
    const [active, setActive] = useState<number | null>(null);

    return (
      <FiltersSlider
        {...args}
        items={defaultItems.map((item) => ({
          label: item.label,
          id: item.value ?? '',
          isActive: item.value === active
        }))}
        onChange={(id: string | number) => setActive(id as number | null)}
      />
    );
  },
  args: {
    transformStep: '200',
    isButtonsEnabled: true,
    isDesktop: true,
    'data-role': 'filters'
  },
  name: 'FiltersSlider'
};
