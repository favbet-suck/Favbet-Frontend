import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { BOX_SIZES_VALUE } from './constants';
import { Box } from './index';

const argTypes = {
  direction: {
    control: 'select',
    options: ['row', 'column', 'row-reverse', 'column-reverse'],
    description: 'The direction of the flex container'
  },
  justify: {
    control: 'select',
    options: ['center', 'left', 'right', 'around', 'between', 'start', 'end'],
    description: 'The justify-content property of the flex container'
  },
  align: {
    control: 'select',
    options: ['center', 'start', 'end', 'baseline', 'right'],
    description: 'The align-items property of the flex container'
  },
  wrap: {
    control: 'boolean',
    description: 'Whether the flex container should wrap its items'
  },
  padding: {
    control: 'text',
    description:
      'The padding of the box (can be a single value or multiple values like "s m")'
  },
  margin: {
    control: 'text',
    description:
      'The margin of the box (can be a single value or multiple values like "s m")'
  },
  top: {
    control: 'select',
    options: Object.keys(BOX_SIZES_VALUE),
    description: 'The top margin of the box'
  },
  bottom: {
    control: 'select',
    options: Object.keys(BOX_SIZES_VALUE),
    description: 'The bottom margin of the box'
  },
  left: {
    control: 'select',
    options: Object.keys(BOX_SIZES_VALUE),
    description: 'The left margin of the box'
  },
  right: {
    control: 'select',
    options: Object.keys(BOX_SIZES_VALUE),
    description: 'The right margin of the box'
  },
  gap: {
    control: 'select',
    options: Object.keys(BOX_SIZES_VALUE),
    description: 'The gap between flex items'
  },
  flexGrow: {
    control: 'number',
    description: 'The flex-grow property of the box'
  },
  flexBasis: {
    control: 'text',
    description: 'The flex-basis property of the box'
  },
  flexShrink: {
    control: 'number',
    description: 'The flex-shrink property of the box'
  },
  component: {
    control: { disable: true }
  },
  style: {
    control: { disable: true }
  }
} as const;

const argTypesWithoutControl = {
  direction: { ...argTypes.direction, control: false },
  justify: { ...argTypes.justify, control: false },
  align: { ...argTypes.align, control: false },
  wrap: { ...argTypes.wrap, control: false },
  padding: { ...argTypes.padding, control: false },
  margin: { ...argTypes.margin, control: false },
  top: { ...argTypes.top, control: false },
  bottom: { ...argTypes.bottom, control: false },
  left: { ...argTypes.left, control: false },
  right: { ...argTypes.right, control: false },
  gap: { ...argTypes.gap, control: false },
  flexGrow: { ...argTypes.flexGrow, control: false },
  flexBasis: { ...argTypes.flexBasis, control: false },
  flexShrink: { ...argTypes.flexShrink, control: false }
} as const;

const meta: Meta<typeof Box> = {
  title: 'Design System 2.0 / Box',
  component: Box,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A flexible box component that provides a convenient way to create flexbox layouts.

## Features
- Flexible direction (row, column, row-reverse, column-reverse)
- Multiple justify options (center, start, end, between, around)
- Multiple align options (center, start, end, baseline)
- Wrap control
- Spacing control (padding, margin, gap)
- Flex properties (flexGrow, flexBasis, flexShrink)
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
type Story = StoryObj<typeof Box>;

const styles = {
  width: 100,
  height: 20,
  fontFamily: 'var(--b-font-family-base)'
};

const stylesPoints = {
  background: 'gray',
  width: 20,
  flexGrow: 1
};

export const Default: Story = {
  name: 'Box',
  render: (args) => (
    <Box
      {...args}
      style={{
        background: 'var(--color-primary)',
        minHeight: 100,
        minWidth: 200,
        color: 'white',
        padding: '16px'
      }}
    >
      Box Content
    </Box>
  ),
  args: {
    direction: 'row',
    justify: 'center',
    align: 'center',
    wrap: false,
    padding: 'm',
    margin: 'm',
    gap: 'm',
    flexGrow: 0,
    flexBasis: 'auto',
    flexShrink: 1
  }
};

export const Margins: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box direction="column">
      <Box>
        <Box direction="column">
          <Box direction="column">
            <Box
              top="xs"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin top xs
            </Box>
          </Box>
          <Box direction="column">
            <Box
              top="s"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin top s
            </Box>
          </Box>
          <Box direction="column">
            <Box
              top="m"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin top m
            </Box>
          </Box>
          <Box direction="column">
            <Box
              top="ms"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin top ms
            </Box>
          </Box>
          <Box direction="column">
            <Box
              top="l"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin top l
            </Box>
          </Box>
          <Box direction="column">
            <Box
              top="xl"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin top xl
            </Box>
          </Box>
          <Box direction="column">
            <Box
              top="xxl"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin top xxl
            </Box>
          </Box>
        </Box>
        <Box left="s" style={{ width: 2, background: 'gray' }} />
        <Box top="xs" direction="column">
          <Box>
            <Box
              left="xs"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin left xs
            </Box>
          </Box>
          <Box top="m">
            <Box
              left="s"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin left s
            </Box>
          </Box>
          <Box top="m">
            <Box
              left="m"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin left m
            </Box>
          </Box>
          <Box top="m">
            <Box
              left="ms"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin left ms
            </Box>
          </Box>
          <Box top="m">
            <Box
              left="l"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin left l
            </Box>
          </Box>
          <Box top="m">
            <Box
              left="xl"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin left xl
            </Box>
          </Box>
          <Box top="m">
            <Box
              left="xxl"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin left xxl
            </Box>
          </Box>
        </Box>
      </Box>
      <Box top="xl" align="start">
        <Box flexGrow={1}>
          <Box style={stylesPoints} />
          <Box direction="column">
            <Box
              margin="xs"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin xs
            </Box>
          </Box>
          <Box style={stylesPoints} />
        </Box>
        <Box left="l" flexGrow={1}>
          <Box style={stylesPoints} />
          <Box direction="column">
            <Box
              margin="s"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin s
            </Box>
          </Box>
          <Box style={stylesPoints} />
        </Box>
        <Box left="l" flexGrow={1}>
          <Box style={stylesPoints} />
          <Box direction="column">
            <Box
              margin="m"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin m
            </Box>
          </Box>
          <Box style={stylesPoints} />
        </Box>
        <Box left="l" flexGrow={1}>
          <Box style={stylesPoints} />
          <Box direction="column">
            <Box
              margin="l"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Margin l
            </Box>
          </Box>
          <Box style={stylesPoints} />
        </Box>
      </Box>
      <Box top="xl">
        <Box style={stylesPoints} />
        <Box direction="column">
          <Box
            margin="l s m s"
            style={{ background: 'var(--color-primary)', ...styles }}
          >
            Margin l s m s
          </Box>
        </Box>
        <Box style={stylesPoints} />
      </Box>
    </Box>
  )
};

export const Paddings: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box direction="column">
      <Box>
        <Box direction="column">
          <Box direction="column">
            <Box
              padding="xs"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Padding xs
            </Box>
          </Box>
          <Box direction="column">
            <Box
              padding="s"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Padding s
            </Box>
          </Box>
          <Box direction="column">
            <Box
              padding="m"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Padding m
            </Box>
          </Box>
          <Box direction="column">
            <Box
              padding="l"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Padding l
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
};

export const Justify: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box direction="column">
      <Box>
        <Box direction="column">
          <Box direction="column">
            <Box
              justify="start"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Justify start
            </Box>
          </Box>
          <Box direction="column">
            <Box
              justify="center"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Justify center
            </Box>
          </Box>
          <Box direction="column">
            <Box
              justify="end"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Justify end
            </Box>
          </Box>
          <Box direction="column">
            <Box
              justify="between"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Justify between
            </Box>
          </Box>
          <Box direction="column">
            <Box
              justify="around"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Justify around
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
};

export const Align: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box direction="column">
      <Box>
        <Box direction="column">
          <Box direction="column">
            <Box
              align="start"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Align start
            </Box>
          </Box>
          <Box direction="column">
            <Box
              align="center"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Align center
            </Box>
          </Box>
          <Box direction="column">
            <Box
              align="end"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Align end
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
};

export const Direction: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box direction="column">
      <Box>
        <Box direction="column">
          <Box direction="column">
            <Box
              direction="row"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Direction row
            </Box>
          </Box>
          <Box direction="column">
            <Box
              direction="column"
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Direction column
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
};

export const Wrap: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box direction="column">
      <Box>
        <Box direction="column">
          <Box direction="column">
            <Box
              wrap={false}
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Wrap nowrap
            </Box>
          </Box>
          <Box direction="column">
            <Box
              wrap={true}
              style={{ background: 'var(--color-primary)', ...styles }}
            >
              Wrap wrap
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
};

export const Shadows: Story = {
  argTypes: argTypesWithoutControl,
  render: () => (
    <Box direction="column">
      <Box>
        <Box direction="column">
          <Box direction="column">
            <Box
              style={{
                background: 'var(--color-primary)',
                ...styles,
                boxShadow: 'var(--b-box-shadow-1)'
              }}
            >
              Shadow xs
            </Box>
          </Box>
          <Box direction="column">
            <Box
              style={{
                background: 'var(--color-primary)',
                ...styles,
                boxShadow: 'var(--b-box-shadow-2)'
              }}
            >
              Shadow s
            </Box>
          </Box>
          <Box direction="column">
            <Box
              style={{
                background: 'var(--color-primary)',
                ...styles,
                boxShadow: 'var(--b-box-shadow-3)'
              }}
            >
              Shadow m
            </Box>
          </Box>
          <Box direction="column">
            <Box
              style={{
                background: 'var(--color-primary)',
                ...styles,
                boxShadow: 'var(--b-box-shadow-4)'
              }}
            >
              Shadow l
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
};
