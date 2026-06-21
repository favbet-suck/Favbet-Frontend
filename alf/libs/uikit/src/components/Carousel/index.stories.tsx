import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { uniqueId } from 'lodash-es';
import { Box } from '../Box';
import { DOTS_TYPE } from '../Dots/constants';
import img1 from './images/1.svg';
import img2 from './images/2.svg';
import { SwiperCarousel } from './index';

const meta: Meta<typeof SwiperCarousel> = {
  title: 'Design System 2.0 / Carousel',
  component: SwiperCarousel,
  tags: ['autodocs'],
  parameters: {
    controls: {
      expanded: true
    },
    docs: {
      description: {
        component: `
A flexible carousel component that supports various navigation options, auto-play, and responsive layouts.

## Features
- Automatic sliding with configurable intervals
- Navigation arrows and dots
- Infinite loop option
- Multiple slides view
- Responsive breakpoints
- Touch and mouse wheel support
- Custom header component support

## Usage
\`\`\`tsx
import { SwiperCarousel } from '@namespace/uikit';

const MyComponent = () => {
  return (
    <SwiperCarousel
      autoPlay={true}
      rotationInterval={5}
      navigation={{
        arrows: true,
        dots: { type: DOTS_TYPE.SMALL }
      }}
    >
      <div>Slide 1</div>
      <div>Slide 2</div>
    </SwiperCarousel>
  );
}
\`\`\`
`
      }
    }
  },
  argTypes: {
    autoPlay: {
      control: 'boolean',
      description: 'Enable automatic sliding'
    },
    rotationInterval: {
      control: { type: 'number', min: 1, max: 10, step: 1 },
      description: 'Interval between slides in seconds'
    },
    navigation: {
      control: 'object',
      description: 'Navigation configuration for arrows and dots'
    },
    circular: {
      control: 'boolean',
      description: 'Enable infinite loop for continuous sliding'
    },
    slidesPerView: {
      control: { type: 'number', min: 1, max: 5, step: 1 },
      description: 'Number of slides to show at once'
    },
    spaceBetween: {
      control: { type: 'number', min: 0, max: 50, step: 5 },
      description: 'Space between slides in pixels'
    },
    headerComponent: {
      control: false
    },
    arrow: {
      control: false
    },
    breakpoints: {
      control: false
    }
  }
};

export default meta;
type Story = StoryObj<typeof SwiperCarousel>;

const images = [img1, img2];

export const CarouselDefault: Story = {
  args: {
    navigation: {
      arrows: true,
      dots: {
        type: DOTS_TYPE.SMALL
      }
    },
    circular: true,
    autoPlay: true,
    slidesPerView: 1,
    rotationInterval: 5,
    spaceBetween: 0
  },
  render: (args) => (
    <Box>
      <SwiperCarousel {...args}>
        {images.map((ImageComponent) => (
          <div
            key={uniqueId()}
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <div style={{ width: '100%', height: '100%', maxWidth: '800px' }}>
              <ImageComponent
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>
          </div>
        ))}
      </SwiperCarousel>
    </Box>
  ),
  name: 'Carousel'
};
