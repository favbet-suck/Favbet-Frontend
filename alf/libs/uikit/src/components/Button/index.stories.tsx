import type { ArgTypes, Meta, StoryObj } from '@storybook/react-webpack5';
import { Icon } from '@namespace/icons2';
import { Br } from '../../../helpers';
import { Box } from '../Box';
import { Button, ButtonProps } from './index';
import { ActionTypes, Indents } from './types';

const argTypes: Partial<ArgTypes<ButtonProps>> = {
  intent: {
    control: { type: 'select' },
    options: ['primary', 'secondary', 'tertiary', 'quaternary', 'quinary'],
    description: 'Defines the visual style and emphasis level of the button'
  },
  size: {
    control: { type: 'select' },
    options: ['s', 'm', 'l', 'xl'],
    description: 'Controls the button dimensions and padding'
  },
  actionType: {
    control: { type: 'select' },
    options: ['color1', 'color2', 'color3', 'color4'],
    description:
      'Determines the color scheme and visual treatment of the button'
  },
  disabled: {
    control: { type: 'boolean' },
    description:
      'When true, prevents user interaction and applies disabled styling'
  },
  processing: {
    control: { type: 'boolean' },
    description: 'Shows a loading state and prevents interaction while true'
  },
  fullWidth: {
    control: { type: 'boolean' },
    description: 'Makes the button expand to fill its container width'
  },
  iconOnly: {
    control: { type: 'boolean' },
    description: 'When true, hides the button text and shows only the icon'
  },
  component: {
    control: { disable: true },
    description:
      'The base HTML element or custom component that the Button will render as (e.g., button, a, div)'
  },
  className: {
    control: { type: 'text' },
    description: 'Additional CSS class name for the button element'
  },
  contentClass: {
    control: { type: 'text' },
    description: 'Additional CSS class name for the button content wrapper'
  },
  to: {
    control: { type: 'text' },
    description: 'URL for navigation when using the button as a link'
  },
  children: {
    control: { type: 'text' },
    description: 'The content to be displayed inside the button'
  },
  iconLeft: {
    control: { type: 'select' },
    description:
      'Icon component to be displayed on the left side of the button',
    options: [undefined, 'arrow-up', 'arrow-down'],
    mapping: {
      'arrow-up': <Icon name="icons/general/nav/arrow-up" />,
      'arrow-down': <Icon name="icons/general/nav/arrow-down" />
    }
  },
  iconRight: {
    control: { type: 'select' },
    options: [undefined, 'arrow-up', 'arrow-down'],
    description:
      'Icon component to be displayed on the right side of the button',
    mapping: {
      'arrow-up': <Icon name="icons/general/nav/arrow-up" />,
      'arrow-down': <Icon name="icons/general/nav/arrow-down" />
    }
  },
  elementLeft: {
    control: { type: 'select' },
    options: [undefined, 'badge', 'counter'],
    description:
      'Custom element to be displayed on the left side of the button',
    mapping: {
      badge: (
        <Box
          component="span"
          style={{
            background: '#FF3B30',
            color: 'white',
            padding: '2px 6px',
            borderRadius: '10px',
            fontSize: '12px'
          }}
        >
          New
        </Box>
      ),
      counter: (
        <Box
          component="span"
          style={{
            background: '#007AFF',
            color: 'white',
            padding: '2px 6px',
            borderRadius: '10px',
            fontSize: '12px'
          }}
        >
          5
        </Box>
      )
    }
  },
  elementRight: {
    control: { type: 'select' },
    options: [undefined, 'badge', 'counter'],
    description:
      'Custom element to be displayed on the right side of the button',
    mapping: {
      badge: (
        <Box
          component="span"
          style={{
            background: '#FF3B30',
            color: 'white',
            padding: '2px 6px',
            borderRadius: '10px',
            fontSize: '12px'
          }}
        >
          New
        </Box>
      ),
      counter: (
        <Box
          component="span"
          style={{
            background: '#007AFF',
            color: 'white',
            padding: '2px 6px',
            borderRadius: '10px',
            fontSize: '12px'
          }}
        >
          5
        </Box>
      )
    }
  },
  'data-role': {
    control: { type: 'text' },
    description: 'Data attribute for testing and identification purposes'
  },
  styles: {
    control: { type: 'object' },
    description: 'Inline styles to be applied to the button element'
  },
  customIconSize: {
    control: { type: 'text' },
    description: 'Custom size for icons within the button'
  },
  type: {
    control: { type: 'text' },
    description:
      'HTML button type attribute (e.g., "button", "submit", "reset")'
  },
  onClick: {
    control: { disable: true },
    description: 'Callback function to be called when the button is clicked'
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

const meta: Meta<typeof Button> = {
  title: 'Design System 2.0 / Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: `
A versatile button component that supports various styles, sizes, and states.

## Features
- Multiple intents (primary, secondary, tertiary, etc.)
- Different sizes (s, m, l, xl)
- Icon support (left and right)
- Loading state
- Disabled state
- Full width option
- Custom elements support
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
type Story = StoryObj<typeof Button>;

export const Buttons: Story = {
  render: (args) => (
    <Box>
      <Button {...args} />
    </Box>
  ),
  args: {
    children: 'Button',
    intent: 'primary',
    size: 'm',
    actionType: 'color1',
    disabled: false,
    processing: false,
    fullWidth: false,
    iconOnly: false
  },
  name: 'Button'
};

export const ButtonsIntents: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box padding="m" style={{ background: 'var(--color_15)' }}>
      <Box right="ms">
        <Button intent="primary">Button Primary</Button>
      </Box>
      <Box right="ms">
        <Button intent="secondary">Button Secondary</Button>
      </Box>
      <Box right="ms">
        <Button intent="tertiary">Button Tertiary</Button>
      </Box>
      <Box right="ms">
        <Button intent="quaternary">Button Quaternary</Button>
      </Box>
      <Box right="ms">
        <Button intent="quinary">Button Quinary</Button>
      </Box>
    </Box>
  )
};

export const ButtonsSizes: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box direction="column">
      <Box>
        <Box right="ms">
          <Button size="s">Button Size S</Button>
        </Box>
        <Box right="ms">
          <Button size="m">Button Size M</Button>
        </Box>
        <Box right="ms">
          <Button size="l">Button Size L</Button>
        </Box>
        <Box right="ms">
          <Button size="xl">Button Size XL</Button>
        </Box>
      </Box>
      <Br />
      <Button fullWidth={true}>Button Full Width</Button>
      <Br />
    </Box>
  )
};

export const ButtonsIcons: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box>
      <Box right="ms">
        <Button
          iconLeft={
            <Icon fill="#fff" size="m" name="icons/general/nav/arrow-up" />
          }
        >
          Button IconLeft
        </Button>
      </Box>
      <Box right="ms">
        <Button
          iconRight={
            <Icon fill="#fff" size="m" name="icons/general/nav/arrow-up" />
          }
        >
          Button IconRight
        </Button>
      </Box>
      <Box right="ms">
        <Button
          iconOnly={true}
          iconRight={
            <Icon fill="#fff" size="m" name="icons/general/nav/arrow-up" />
          }
        >
          Button IconOnly
        </Button>
      </Box>
    </Box>
  )
};

export const ButtonsProcessing: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box direction="column">
      <Box>
        <Box right="ms">
          <Button size="s" processing={true}>
            Button Processing S
          </Button>
        </Box>
        <Box right="ms">
          <Button size="m" processing={true}>
            Button Processing M
          </Button>
        </Box>
        <Box right="ms">
          <Button size="l" processing={true}>
            Button Processing L
          </Button>
        </Box>
        <Box right="ms">
          <Button size="xl" processing={true}>
            Button Processing XL
          </Button>
        </Box>
      </Box>
      <Box top="ms">
        <Button size="l" fullWidth={true} processing={true}>
          Button Processing XL
        </Button>
      </Box>
    </Box>
  )
};

export const ButtonsActionTypes: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box>
      <Box right="ms">
        <Button actionType="color1">Button Color1</Button>
      </Box>
      <Box right="ms">
        <Button actionType="color2">Button Color2</Button>
      </Box>
      <Box right="ms">
        <Button actionType="color3">Button Color3</Button>
      </Box>
      <Box right="ms">
        <Button actionType="color4">Button Color4</Button>
      </Box>
    </Box>
  )
};

const getButtons = (actionType: ActionTypes, intent: Indents) => {
  let background = '#E5E5E5';
  if (actionType === 'color4' && intent === 'secondary') {
    background = 'gray';
  }
  return (
    <Box padding="s" style={{ background, overflow: 'auto' }}>
      <Box direction="column" right="ms">
        <Box bottom="ms">
          <Button size="s" actionType={actionType} intent={intent}>
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button size="m" actionType={actionType} intent={intent}>
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button size="l" actionType={actionType} intent={intent}>
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button size="xl" actionType={actionType} intent={intent}>
            Button
          </Button>
        </Box>
      </Box>
      <Box direction="column" right="ms">
        <Box bottom="ms">
          <Button
            size="s"
            actionType={actionType}
            processing={true}
            intent={intent}
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="m"
            actionType={actionType}
            processing={true}
            intent={intent}
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="l"
            actionType={actionType}
            processing={true}
            intent={intent}
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="xl"
            actionType={actionType}
            processing={true}
            intent={intent}
          >
            Button
          </Button>
        </Box>
      </Box>
      <Box direction="column" right="ms">
        <Box bottom="ms">
          <Button
            size="s"
            actionType={actionType}
            disabled={true}
            intent={intent}
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="m"
            actionType={actionType}
            disabled={true}
            intent={intent}
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="l"
            actionType={actionType}
            disabled={true}
            intent={intent}
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="xl"
            actionType={actionType}
            disabled={true}
            intent={intent}
          >
            Button
          </Button>
        </Box>
      </Box>
      <Box direction="column" right="ms">
        <Box bottom="ms">
          <Button
            size="s"
            actionType={actionType}
            intent={intent}
            iconLeft={
              <Icon
                fill="currentColor"
                size="m"
                name="icons/general/nav/arrow-up"
              />
            }
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="m"
            actionType={actionType}
            intent={intent}
            iconLeft={
              <Icon
                fill="currentColor"
                size="m"
                name="icons/general/nav/arrow-up"
              />
            }
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="l"
            actionType={actionType}
            intent={intent}
            iconLeft={
              <Icon
                fill="currentColor"
                size="m"
                name="icons/general/nav/arrow-up"
              />
            }
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="xl"
            actionType={actionType}
            intent={intent}
            iconLeft={
              <Icon
                fill="currentColor"
                size="m"
                name="icons/general/nav/arrow-up"
              />
            }
          >
            Button
          </Button>
        </Box>
      </Box>
      <Box direction="column" right="ms">
        <Box bottom="ms">
          <Button
            size="s"
            actionType={actionType}
            intent={intent}
            iconRight={
              <Icon
                fill="currentColor"
                size="m"
                name="icons/general/nav/arrow-up"
              />
            }
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="m"
            actionType={actionType}
            intent={intent}
            iconRight={
              <Icon
                fill="currentColor"
                size="m"
                name="icons/general/nav/arrow-up"
              />
            }
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="l"
            actionType={actionType}
            intent={intent}
            iconRight={
              <Icon
                fill="currentColor"
                size="m"
                name="icons/general/nav/arrow-up"
              />
            }
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="xl"
            actionType={actionType}
            intent={intent}
            iconRight={
              <Icon
                fill="currentColor"
                size="m"
                name="icons/general/nav/arrow-up"
              />
            }
          >
            Button
          </Button>
        </Box>
      </Box>
      <Box direction="column" right="ms">
        <Box bottom="ms">
          <Button
            size="s"
            actionType={actionType}
            iconOnly={true}
            intent={intent}
            iconRight={
              <Icon
                fill="currentColor"
                size="m"
                name="icons/general/nav/arrow-up"
              />
            }
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="m"
            actionType={actionType}
            iconOnly={true}
            intent={intent}
            iconRight={
              <Icon
                fill="currentColor"
                size="m"
                name="icons/general/nav/arrow-up"
              />
            }
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="l"
            actionType={actionType}
            iconOnly={true}
            intent={intent}
            iconRight={
              <Icon
                fill="currentColor"
                size="m"
                name="icons/general/nav/arrow-up"
              />
            }
          >
            Button
          </Button>
        </Box>
        <Box bottom="ms">
          <Button
            size="xl"
            actionType={actionType}
            iconOnly={true}
            intent={intent}
            iconRight={
              <Icon
                fill="currentColor"
                size="m"
                name="icons/general/nav/arrow-up"
              />
            }
          >
            Button
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export const ButtonsActionTypeColor1Primary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color1', 'primary')
};

export const ButtonsActionTypeColor2Primary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color2', 'primary')
};

export const ButtonsActionTypeColor3Primary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color3', 'primary')
};

export const ButtonsActionTypeColor4Primary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color4', 'primary')
};

export const ButtonsActionTypeColor1Secondary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color1', 'secondary')
};

export const ButtonsActionTypeColor2Secondary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color2', 'secondary')
};

export const ButtonsActionTypeColor3Secondary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color3', 'secondary')
};

export const ButtonsActionTypeColor4Secondary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color4', 'secondary')
};

export const ButtonsActionTypeColor1Tertiary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color1', 'tertiary')
};

export const ButtonsActionTypeColor2Tertiary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color2', 'tertiary')
};

export const ButtonsActionTypeColor3Tertiary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color3', 'tertiary')
};

export const ButtonsActionTypeColor4Tertiary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color4', 'tertiary')
};

export const ButtonsActionTypeColor1Quaternary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color1', 'quaternary')
};

export const ButtonsActionTypeColor2Quaternary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color2', 'quaternary')
};

export const ButtonsActionTypeColor3Quaternary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color3', 'quaternary')
};

export const ButtonsActionTypeColor4Quaternary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color4', 'quaternary')
};

export const ButtonsActionTypeColor5Quaternary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color5', 'quaternary')
};

export const ButtonsActionTypeColor1Quinary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color1', 'quinary')
};

export const ButtonsActionTypeColor2Quinary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color2', 'quinary')
};

export const ButtonsActionTypeColor3Quinary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color3', 'quinary')
};

export const ButtonsActionTypeColor4Quinary: Story = {
  argTypes: argTypesWithoutControl,
  render: () => getButtons('color4', 'quinary')
};
