import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Box } from '../Box';
import img from './images/1.svg?url';
import img1 from './images/2.svg?url';
import img2 from './images/3.svg?url';
import { LazyLoadImage } from './index';

import 'react-lazy-load-image-component/src/effects/blur.css';

const images = [img, img1, img2].map((image: string | { default: string }) => {
  if (typeof image === 'string') {
    return image;
  }
  return image.default;
});

const meta: Meta<typeof LazyLoadImage> = {
  title: 'Design System 2.0 / LazyLoadImage',
  component: LazyLoadImage,
  tags: ['autodocs'],
  argTypes: {
    src: {
      control: 'select',
      options: images,
      description: 'Source image URL',
      defaultValue: images[0]
    },
    alt: {
      control: 'text',
      description: 'Alternative text for the image',
      defaultValue: 'Lazy loaded image'
    },
    width: {
      control: 'text',
      description: 'Width of the image',
      defaultValue: '100%'
    },
    height: {
      control: 'text',
      description: 'Height of the image',
      defaultValue: '100%'
    },
    effect: {
      control: 'select',
      options: ['blur', 'opacity', null],
      description: 'Loading effect type',
      defaultValue: null
    },
    visibleByDefault: {
      control: 'boolean',
      description: 'Whether the image should be visible by default',
      defaultValue: true
    },
    draggable: {
      control: 'boolean',
      description: 'Whether the image is draggable',
      defaultValue: false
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

const LazyLoadImageWrapper = ({
  style,
  ...args
}: Parameters<typeof LazyLoadImage>[0]) => {
  return (
    <Box
      justify="center"
      align="center"
      direction="column"
      style={{
        backgroundColor: '#ffffff',
        padding: '20px',
        width: '100%',
        height: '400px'
      }}
    >
      <LazyLoadImage
        {...args}
        style={{
          maxWidth: '400px',
          height: 'auto',
          objectFit: 'contain',
          ...style
        }}
      />
    </Box>
  );
};

export const Default: Story = {
  args: {
    src: images[0],
    alt: 'Lazy loaded image',
    width: '100%',
    height: '100%',
    effect: 'blur',
    visibleByDefault: true,
    draggable: false
  },
  render: (args) => <LazyLoadImageWrapper {...args} />,
  name: 'LazyLoadImage'
};
