import type { ArgTypes, Meta, StoryObj } from '@storybook/react-webpack5';
import { Flag, Icon } from '@namespace/icons2';
import { AText } from '../AText';
import { Box } from '../Box';
import { ICONS_LOCATIONS } from './constants';
import { Accordion, AccordionProps } from './index';

const argTypes: Partial<ArgTypes<AccordionProps>> = {
  title: {
    control: { type: 'text' },
    description: 'Accordion title content'
  },
  withArrows: {
    control: { type: 'boolean' },
    description: 'Whether to show arrow icons'
  },
  arrowsLocation: {
    control: { type: 'select' },
    options: [ICONS_LOCATIONS.START, ICONS_LOCATIONS.END],
    description: 'Location of the arrow icons'
  },
  arrowsColor: {
    control: { type: 'text' },
    description:
      'Color of the arrow icons (CSS variable name without -- prefix)'
  },
  arrowsSize: {
    control: { type: 'select' },
    options: [undefined, 'xs', 's', 'm', 'l'],
    description: 'Size of the arrow icons'
  },
  isOpenDefault: {
    control: { disable: true },
    description: 'Whether the accordion is open by default'
  },
  isCollapsible: {
    control: { type: 'boolean' },
    description: 'Whether the accordion can be collapsed'
  },
  'data-role': {
    control: { type: 'text' },
    description: 'Data attribute for testing and identification purposes'
  },
  onToggle: {
    control: { disable: true }
  },
  isOpen: {
    control: { disable: true },
    description: 'Controlled state of the accordion'
  },
  classNames: {
    control: { disable: true }
  },
  middleContent: {
    control: { disable: true }
  },
  icon: {
    control: { disable: true }
  }
};

const argTypesWithoutControl = Object.entries(argTypes).reduce(
  (acc, [key, value]) => ({
    ...acc,
    [key]: {
      ...value,
      control: false
    }
  }),
  {}
);

const meta: Meta<typeof Accordion> = {
  title: 'Design System 2.0 / Accordion',
  component: Accordion,
  parameters: {
    docs: {
      description: {
        component: `
The Accordion component is a vertically stacked set of interactive headings that each contain content. The headings function as controls that enable users to reveal or hide their associated content.

## Features
- Expandable/collapsible sections
- Customizable arrow icons
- Support for custom icons and flags
- Configurable arrow positions
- Controlled and uncontrolled states

## Usage
\`\`\`tsx
import { Accordion } from '@namespace/uikit';

<Accordion
  title="Accordion Title"
  withArrows={true}
  arrowsLocation="end"
>
  Content goes here
</Accordion>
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

type Story = StoryObj<typeof Accordion>;

const Child = () => (
  <Box
    align="center"
    justify="center"
    padding="s"
    style={{
      width: '100%',
      background: 'var(--line_bg_2)',
      padding: 'var(--b-spacing-s)',
      boxShadow: 'inset 0 -1px 0 rgba(0, 0, 0, 0.1)'
    }}
  >
    Children
  </Box>
);

export const Default: Story = {
  render: (args) => (
    <Box style={{ width: '100%', maxWidth: 600 }}>
      <Accordion
        {...args}
        title={
          <AText breed="RU" size="m" color="line_txt_3">
            {args.title || 'Accordion'}
          </AText>
        }
      >
        <Child />
      </Accordion>
    </Box>
  ),
  args: {
    title: 'Accordion',
    withArrows: false,
    arrowsLocation: ICONS_LOCATIONS.END,
    arrowsColor: 'line_txt_3',
    arrowsSize: 's'
  },
  name: 'Accordion'
};

export const AccordionWithArrowAtTheEnd: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box style={{ width: '100%', maxWidth: 600 }}>
      <Accordion
        arrowsColor="line_txt_3"
        title={
          <AText breed="RU" size="m" color="line_txt_3">
            Accordion with arrow at the end
          </AText>
        }
        withArrows={true}
        arrowsLocation={ICONS_LOCATIONS.END}
      >
        <Child />
      </Accordion>
    </Box>
  )
};

export const AccordionWithArrowAtTheStart: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box style={{ width: '100%', maxWidth: 600 }}>
      <Accordion
        arrowsColor="line_txt_3"
        title={
          <AText breed="RU" size="m" color="line_txt_3">
            Accordion with arrow at the start
          </AText>
        }
        withArrows={true}
        arrowsLocation={ICONS_LOCATIONS.START}
      >
        <Child />
      </Accordion>
    </Box>
  )
};

export const AccordionWithIcon: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box style={{ width: '100%', maxWidth: 600 }}>
      <Accordion
        arrowsColor="line_txt_3"
        title={
          <AText breed="RU" size="m" color="line_txt_3">
            Accordion with icon
          </AText>
        }
        icon={<Icon color="line_txt_3" size="s" name="icons/sport/id-1" />}
        arrowsLocation={ICONS_LOCATIONS.START}
      >
        <Child />
      </Accordion>
    </Box>
  )
};

export const AccordionWithFlag: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box style={{ width: '100%', maxWidth: 600 }}>
      <Accordion
        arrowsColor="line_txt_3"
        title={
          <AText breed="RU" size="m" color="line_txt_3">
            Accordion with flag
          </AText>
        }
        arrowsLocation={ICONS_LOCATIONS.START}
        icon={<Flag size="s" iso="UA" />}
      >
        <Child />
      </Accordion>
    </Box>
  )
};

export const AccordionWithFlagAndArrows: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box style={{ width: '100%', maxWidth: 600 }}>
      <Accordion
        arrowsColor="line_txt_3"
        title={
          <AText breed="RU" size="m" color="line_txt_3">
            Accordion with flag
          </AText>
        }
        arrowsLocation={ICONS_LOCATIONS.START}
        withArrows={true}
        icon={<Flag size="s" iso="GB" />}
      >
        <Child />
      </Accordion>
    </Box>
  )
};
