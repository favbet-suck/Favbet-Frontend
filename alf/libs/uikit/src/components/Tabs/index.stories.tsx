import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Br, StorySmallContent } from '../../../helpers';
import { type TabItem, Tabs } from './index';

const meta: Meta<typeof Tabs> = {
  title: 'Design System 2.0 / Tabs',
  component: Tabs,
  tags: ['autodocs'],
  argTypes: {
    activeTabIndex: {
      control: { type: 'number', min: 0, max: 1 },
      description: 'Index of the active tab',
      defaultValue: 0
    },
    isDesktop: {
      control: 'boolean',
      description: 'Controls whether the tabs are in desktop mode',
      defaultValue: true
    },
    ListComponent: {
      control: false
    },
    classNames: {
      control: false
    },
    list: {
      control: 'object',
      description: 'Array of tab items with their content and properties',
      defaultValue: [
        {
          label: 'Tab 1',
          component: 'Content 1',
          counter: '1'
        },
        {
          label: 'Tab 2',
          component: 'Content 2',
          counter: '2'
        }
      ]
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

const Component1 = () => <div>Component1</div>;
const Component2 = () => <div>Component2</div>;

const defaultList: TabItem[] = [
  {
    component: <Component1 />,
    label: 'Component1',
    onActive: () => {}
  },
  {
    component: <Component2 />,
    label: 'Component2',
    onActive: () => {}
  }
];

const listWithCounters: TabItem[] = [
  {
    component: <Component1 />,
    counter: '1',
    label: 'Component1',
    onActive: () => {}
  },
  {
    component: <Component2 />,
    counter: '2',
    label: 'Component2',
    onActive: () => {}
  }
];

const TabsWrapper = ({
  activeTabIndex = 0,
  isDesktop = true,
  list = defaultList
}: {
  activeTabIndex?: number;
  isDesktop?: boolean;
  list?: TabItem[];
}) => {
  return (
    <StorySmallContent>
      <Tabs list={list} activeTabIndex={activeTabIndex} isDesktop={isDesktop} />
    </StorySmallContent>
  );
};

export const Default: Story = {
  args: {
    activeTabIndex: 0,
    isDesktop: true,
    list: defaultList
  },
  render: (args) => <TabsWrapper {...args} />,
  name: 'Tabs'
};

export const WithCounters: Story = {
  args: {
    activeTabIndex: 0,
    isDesktop: true,
    list: listWithCounters
  },
  render: (args) => (
    <StorySmallContent>
      <Tabs
        list={args.list}
        activeTabIndex={args.activeTabIndex}
        isDesktop={args.isDesktop}
      />
      <Br />
    </StorySmallContent>
  ),
  name: 'Tabs with counter'
};
