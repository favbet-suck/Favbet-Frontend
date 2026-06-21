import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Icon } from '@namespace/icons2';
import { Br } from '../../../helpers';
import { AText } from '../../components/AText';
import { Box } from '../../components/Box';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';

import styles from './index.module.css';

const AtomicComponent = () => (
  <div style={{ background: 'gray' }}>
    <Br />
    <Box direction="column" top="l" className={styles.general}>
      <Box>
        {date}
        {time}
      </Box>
      {container2}
    </Box>

    <Br />
    <Br />

    <Box direction="column" style={{ maxWidth: 750 }}>
      <Box
        direction="column"
        top="l"
        className={styles.general}
        style={{ height: 58 }}
      >
        Box 1
      </Box>
      <Br />
      <Br />
      <Box style={{ background: 'white' }}>
        {date}
        {time}
      </Box>
      <Br />
      <Br />
      <Box style={{ background: 'white' }}>
        <Box>{date}</Box>
        <Box left="l">{time}</Box>
      </Box>
      <Br />
      <Br />
      <Box direction="column" style={{ background: 'white' }}>
        {container2}
      </Box>
      <Br />
      <Br />
      <Box direction="column" style={{ background: 'white' }}>
        <Br />
        {star}
        <Br />
        <Br />
        {names}
        <Br />
        <Br />
        {outcomes}
        <Br />
        <Br />
        <Box>{outcome}</Box>
        <Br />
        <Br />
        <Box style={{ height: 36 }}>{delimeter}</Box>
        <Br />
        <Br />
        <Box>{more}</Box>
        <Br />
        <Br />
      </Box>
    </Box>
  </div>
);

const meta: Meta<typeof AtomicComponent> = {
  title: 'Design System 2.0 / Other / Example',
  component: AtomicComponent,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof AtomicComponent>;

const date = (
  <Box padding="xs m xs s" className={styles.date}>
    <AText breed="R" size="xs" color="txt_color_4">
      12.11
    </AText>
  </Box>
);

const time = (
  <Box padding="xs m xs s" className={styles.time}>
    <AText breed="R" size="xs" className={styles.timeText}>
      12.11
    </AText>
  </Box>
);

const star = (
  <Box align="center" right="s">
    <Icon name="icons/general/state/favorite-on" color="bg_color_1" />
  </Box>
);

const names = (
  <Box top="xs" direction="column" flexGrow={1}>
    <AText breed="R" size="m" color="txt_color_1">
      Грузия
    </AText>
    <AText breed="R" size="m" color="txt_color_1">
      Македония
    </AText>
  </Box>
);

const outcome = (
  <Box padding="s" align="center" className={styles.outcome}>
    <AText breed="B" size="m" color="txt_color_1">
      2.67
    </AText>
  </Box>
);

const outcomes = (
  <Box flexShrink={0}>
    {outcome}
    <Box
      left="s"
      right="s"
      padding="s"
      align="center"
      className={styles.outcome}
    >
      <AText breed="B" size="m" color="txt_color_1">
        2.67
      </AText>
    </Box>
    {outcome}
  </Box>
);

const delimeter = <Box left="m" right="m" className={styles.delimeter} />;

const more = (
  <Box left="ms" padding="s" align="center" className={styles.more}>
    <AText breed="B" size="m" color="txt_color_1">
      + 18
    </AText>
  </Box>
);

const container2 = (
  <Box padding="0 s xs s">
    {star}
    {names}
    {outcomes}
    {delimeter}
    {outcomes}
    {more}
  </Box>
);

const WithAtomicComponent = () => (
  <Box padding="m" flexGrow={1} justify="between" className={styles.general3}>
    <Box align="center" justify="center" className={styles.avatar3}>
      <AText breed="R" size="m" color="color_1">
        Avatar
      </AText>
    </Box>

    <Box align="start" left="s" top="s">
      <AText breed="R" size="m" color="color_1">
        It is text
      </AText>
    </Box>

    <Box flexGrow={1} align="end" left="m">
      <Box flexGrow={1} align="center">
        <Input type="text" placeholder="Danger" />
        <Box flexShrink={0} left="s">
          <Button size="m">
            <AText breed="R" size="xs">
              Press
            </AText>
          </Button>
        </Box>
      </Box>
    </Box>
  </Box>
);

const CurrentComponent = () => (
  <div className={styles.general2}>
    <div className={styles.avatar2}>Avatar</div>
    <div className={styles.text}>It is text</div>
    <div className={styles.formContainer}>
      <div className={styles.form}>
        <Input type="text" placeholder="Danger" className={styles.input} />
        <Button size="m" className={styles.button}>
          <span className={styles.buttonText}>Press</span>
        </Button>
      </div>
    </div>
  </div>
);

export const Atomic: Story = {
  render: () => <AtomicComponent />
};

export const WithAtomic: Story = {
  render: () => <WithAtomicComponent />
};

export const Current: Story = {
  render: () => <CurrentComponent />
};
