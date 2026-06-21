import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Icon } from '@namespace/icons2';
import { Box } from '../../components/Box';

const IconsComponent = () => {
  return (
    <Box direction="column">
      <Icon
        size="xs"
        color="btn_quaternary_color_4"
        name="icons/general/action/move_to"
      />
      <Icon
        size="s"
        color="btn_quaternary_color_3"
        name="icons/general/action/move_to"
      />
      <Icon
        size="m"
        color="btn_quaternary_color_2"
        name="icons/general/action/move_to"
      />
      <Icon
        size="l"
        color="btn_quaternary_color_1"
        name="icons/general/action/move_to"
      />
      <Icon
        size="xl"
        color="btn_quaternary_color_4"
        name="icons/general/action/move_to"
      />
      <Icon
        size="2xl"
        color="btn_quaternary_color_3"
        name="icons/general/action/move_to"
      />
      <Icon
        size="3xl"
        color="btn_quaternary_color_2"
        name="icons/general/action/move_to"
      />
      <Icon
        size="4xl"
        color="btn_quaternary_color_1"
        name="icons/general/action/move_to"
      />
    </Box>
  );
};

const meta: Meta<typeof IconsComponent> = {
  title: 'Design System 2.0 / Other / Icons',
  component: IconsComponent,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof IconsComponent>;

export const Default: Story = {
  render: () => <IconsComponent />
};
