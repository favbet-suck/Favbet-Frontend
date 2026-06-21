import type { ArgTypes, Meta, StoryObj } from '@storybook/react-webpack5';
import { Br, StorySmallContent } from '../../../helpers';
import { AText, ATextProps } from './index';

const argTypes: Partial<ArgTypes<ATextProps>> = {
  breed: {
    control: { type: 'select' },
    options: [undefined, 'R', 'RU', 'B', 'BU'],
    description: 'Text breed (Regular, Regular Uppercase, Bold, Bold Uppercase)'
  },
  size: {
    control: { type: 'select' },
    options: [undefined, '2xs', 'xs', 's', 'm', 'l', 'xl', '2xl', '3xl', '4xl'],
    description: 'Text size'
  },
  intent: {
    control: { type: 'select' },
    options: [
      undefined,
      'color_1',
      'color_2',
      'color_3',
      'color_4',
      'color_5',
      'color_6',
      'color_7',
      'color_error'
    ],
    description: 'Text intent (color variant)'
  },
  color: {
    control: { type: 'text' },
    description:
      'Text color (CSS variable name without -- prefix eg. txt_color_1)'
  },
  transform: {
    control: { type: 'select' },
    options: [undefined, 'capitalize', 'lowercase', 'uppercase', 'initial'],
    description: 'Text transform'
  },
  decoration: {
    control: { type: 'select' },
    options: [undefined, 'none', 'underline', 'overline', 'line-through'],
    description: 'Text decoration'
  },
  align: {
    control: { type: 'select' },
    options: [undefined, 'left', 'right', 'center'],
    description: 'Text alignment'
  },
  breakWord: {
    control: { type: 'select' },
    options: [undefined, 'break-all', 'break-word', 'keep-all', 'normal'],
    description: 'Word breaking behavior'
  },
  overflow: {
    control: { type: 'select' },
    options: [undefined, 'ellipsis', 'hidden'],
    description: 'Text overflow behavior'
  },
  semibold: {
    control: { type: 'boolean' },
    description: 'Whether to use semibold font weight'
  },
  danger: {
    control: { type: 'boolean' },
    description: 'Whether to render content as HTML'
  },
  children: {
    control: { type: 'text' },
    description: 'Text content'
  },
  component: {
    control: { disable: true }
  },
  style: {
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

const meta: Meta<typeof AText> = {
  title: 'Design System 2.0 / AText',
  component: AText,
  parameters: {
    docs: {
      description: {
        component: `
A versatile text component that supports various styles, sizes, and text transformations.

## Features
- Multiple breeds (Regular, Regular Uppercase, Bold, Bold Uppercase)
- Different sizes (2xs to 4xl)
- Various intents (color variants)
- Text transformations (capitalize, lowercase, uppercase)
- Text decorations (underline, overline, line-through)
- Text alignment options
- Word breaking and overflow control
- Semibold weight option
- HTML content support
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

type Story = StoryObj<typeof AText>;

export const Default: Story = {
  render: (args) => (
    <div>
      <AText {...args} />
    </div>
  ),
  args: {
    children: 'Sample Text',
    breed: 'R',
    size: 'm'
  },
  name: 'AText'
};

export const ATextColors: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <div>
      <AText breed="R" size="4xl" color="txt_color_1">
        Regular-4xl-color_1
      </AText>
      <AText breed="R" size="4xl" color="txt_color_1">
        Regular-4xl-color_1
      </AText>
      <Br />
      <AText breed="R" size="4xl" color="txt_color_2">
        Regular-4xl-color_2
      </AText>
      <Br />
      <AText breed="R" size="4xl" color="txt_color_3">
        Regular-4xl-color_3
      </AText>
      <Br />
      <AText breed="R" size="4xl" color="txt_color_4">
        Regular-4xl-color_4
      </AText>
      <Br />
      <AText breed="R" size="4xl" color="txt_color_5">
        Regular-4xl-color_5
      </AText>
      <Br />
      <AText breed="R" size="4xl" color="txt_color_6">
        Regular-4xl-color_6
      </AText>
      <Br />
      <AText breed="R" size="4xl" color="txt_color_7">
        Regular-4xl-color_7
      </AText>
    </div>
  )
};

export const ATextRegular: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <div>
      <AText breed="R" size="4xl" color="txt_color_1">
        regular-4xl
      </AText>
      <Br />
      <AText breed="R" size="3xl" color="txt_color_1">
        regular-3xl
      </AText>
      <Br />
      <AText breed="R" size="2xl" color="txt_color_1">
        regular-2xl
      </AText>
      <Br />
      <AText breed="R" size="xl" color="txt_color_1">
        regular-xl
      </AText>
      <Br />
      <AText breed="R" size="l" color="txt_color_1">
        regular-l
      </AText>
      <Br />
      <AText breed="R" size="m" color="txt_color_1">
        regular-m
      </AText>
      <Br />
      <AText breed="R" size="s" color="txt_color_1">
        regular-s
      </AText>
      <Br />
      <AText breed="R" size="xs" color="txt_color_1">
        regular-xs
      </AText>
      <Br />
      <AText breed="R" size="2xs" color="txt_color_1">
        regular-2xs
      </AText>
    </div>
  )
};

export const ATextRegularUppercase: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <div>
      <AText breed="RU" size="4xl" color="txt_color_1">
        RU-4xl
      </AText>
      <Br />
      <AText breed="RU" size="3xl" color="txt_color_1">
        RU-3xl
      </AText>
      <Br />
      <AText breed="RU" size="2xl" color="txt_color_1">
        RU-2xl
      </AText>
      <Br />
      <AText breed="RU" size="xl" color="txt_color_1">
        RU-xl
      </AText>
      <Br />
      <AText breed="RU" size="l" color="txt_color_1">
        RU-l
      </AText>
      <Br />
      <AText breed="RU" size="m" color="txt_color_1">
        RU-m
      </AText>
      <Br />
      <AText breed="RU" size="s" color="txt_color_1">
        RU-s
      </AText>
      <Br />
      <AText breed="RU" size="xs" color="txt_color_1">
        RU-xs
      </AText>
      <Br />
      <AText breed="RU" size="2xs" color="txt_color_1">
        RU-2xs
      </AText>
    </div>
  )
};

export const ATextBold: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <div>
      <AText breed="B" size="4xl" color="txt_color_1">
        bold-4xl
      </AText>
      <Br />
      <AText breed="B" size="3xl" color="txt_color_1">
        bold-3xl
      </AText>
      <Br />
      <AText breed="B" size="2xl" color="txt_color_1">
        bold-2xl
      </AText>
      <Br />
      <AText breed="B" size="xl" color="txt_color_1">
        bold-xl
      </AText>
      <Br />
      <AText breed="B" size="l" color="txt_color_1">
        bold-l
      </AText>
      <Br />
      <AText breed="B" size="m" color="txt_color_1">
        bold-m
      </AText>
      <Br />
      <AText breed="B" size="s" color="txt_color_1">
        bold-s
      </AText>
      <Br />
      <AText breed="B" size="xs" color="txt_color_1">
        bold-xs
      </AText>
      <Br />
      <AText breed="B" size="2xs" color="txt_color_1">
        bold-2xs
      </AText>
    </div>
  )
};

export const ATextBoldUppercase: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <div>
      <AText breed="BU" size="4xl" color="txt_color_1">
        BU-4xl
      </AText>
      <Br />
      <AText breed="BU" size="3xl" color="txt_color_1">
        BU-3xl
      </AText>
      <Br />
      <AText breed="BU" size="2xl" color="txt_color_1">
        BU-2xl
      </AText>
      <Br />
      <AText breed="BU" size="xl" color="txt_color_1">
        BU-xl
      </AText>
      <Br />
      <AText breed="BU" size="l" color="txt_color_1">
        BU-l
      </AText>
      <Br />
      <AText breed="BU" size="m" color="txt_color_1">
        BU-m
      </AText>
      <Br />
      <AText breed="BU" size="s" color="txt_color_1">
        BU-s
      </AText>
      <Br />
      <AText breed="BU" size="xs" color="txt_color_1">
        BU-xs
      </AText>
      <Br />
      <AText breed="BU" size="2xs" color="txt_color_1">
        BU-2xs
      </AText>
    </div>
  )
};

export const ATextOtherProps: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <StorySmallContent>
      <AText breed="R" size="l" transform="uppercase" color="txt_color_1">
        regular-l-uppercase
      </AText>
      <Br />
      <AText breed="R" size="l" transform="lowercase" color="txt_color_1">
        regular-l-lowercase
      </AText>
      <Br />
      <AText breed="R" size="l" decoration="underline" color="txt_color_1">
        regular-l-underline
      </AText>
      <Br />
      <AText breed="R" size="l" decoration="overline" color="txt_color_1">
        regular-l-overline
      </AText>
      <Br />
      <AText breed="R" size="l" color="txt_color_1">
        regular-l-bold
      </AText>
      <Br />
      <AText breed="R" size="l" color="txt_color_1">
        regular-l-semibold
      </AText>
      <Br />
      <AText breed="R" size="l" align="left" color="txt_color_1">
        regular-l-align-left
      </AText>
      <Br />
      <AText breed="R" size="l" align="right" color="txt_color_1">
        regular-l-align-right
      </AText>
      <Br />
      <AText breed="R" size="l" breakWord="break-all" color="txt_color_1">
        regular-l-align-break-all body-l-align-break-all body-l-align-break-all
      </AText>
      <Br />
      <AText breed="R" size="l" breakWord="break-word" color="txt_color_1">
        regular-l-align-break-word body-l-align-break-word
        body-l-align-break-word
      </AText>
    </StorySmallContent>
  )
};
