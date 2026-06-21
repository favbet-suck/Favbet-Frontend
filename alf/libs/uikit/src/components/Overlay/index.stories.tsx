import { ReactElement, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { AText } from '../AText';
import { Box } from '../Box';
import { Overlay } from './index';

import styles from './stories.module.css';

const meta: Meta<typeof Overlay> = {
  title: 'Design System 2.0 / Overlay',
  component: Overlay,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof Overlay>;

export const Default: Story = {
  render: () => (
    <Box className={styles.fakeBackground}>
      Main content main content main content main content main content main
      content main content main content main content main content.
      <Overlay classNames={{ wrapperClass: styles.overlayContent }}>
        <Box className={styles.overlayContentWrapper}>
          <AText size="l" breed="BU" intent="color_4">
            This is the overlay body
          </AText>
        </Box>
      </Overlay>
    </Box>
  ),
  name: 'Overlay'
};

const OnClickComponent = () => {
  const childrenNode = (
    <Box className={styles.overlayContentWrapper}>
      <AText size="l" breed="BU" intent="color_4">
        This is the overlay body
      </AText>
    </Box>
  );

  const [children, setChildren] = useState<ReactElement | null>(null);

  return (
    <Box className={styles.fakeBackground}>
      Main content click here
      <Overlay
        classNames={{ wrapperClass: styles.overlayContent }}
        onClick={() => {
          setChildren(children ? null : childrenNode);
        }}
      >
        {children}
      </Overlay>
    </Box>
  );
};

export const OnClick: Story = {
  render: () => <OnClickComponent />
};
