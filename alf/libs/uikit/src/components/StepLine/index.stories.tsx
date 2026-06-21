import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Br } from '../../../helpers';
import { Box } from '../Box';
import { StepLine } from './index';

const meta: Meta<typeof StepLine> = {
  title: 'Design System 2.0 / StepLine',
  component: StepLine,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'StepLine is a component that displays a progress indicator with multiple steps. It can show the current active step and optionally display titles for each step.'
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof StepLine>;

const ViewsComponent = () => {
  const stepsMap = [
    { type: 'activeStep1' },
    { type: 'activeStep1' },
    { type: 'activeStep1' }
  ];

  return (
    <Box
      direction="column"
      style={{
        backgroundColor: '#ffffff',
        width: '100%',
        height: '100%',
        padding: '20px'
      }}
    >
      <StepLine steps={stepsMap} activeStep={1} />
      <Br />
      <StepLine steps={stepsMap} activeStep={2} />
      <Br />
      <StepLine steps={stepsMap} activeStep={3} />
    </Box>
  );
};

const ViewsWithTitleComponent = () => {
  const stepsMap = [
    { type: 'activeStep1', config: { title: 'Lorem ipsum dolor' } },
    { type: 'activeStep1', config: { title: 'Lorem ipsum dolor' } },
    { type: 'activeStep1', config: { title: 'Lorem ipsum dolor' } }
  ];

  return (
    <Box
      direction="column"
      style={{
        backgroundColor: '#ffffff',
        width: '100%',
        height: '100%',
        padding: '20px'
      }}
    >
      <StepLine steps={stepsMap} activeStep={1} />
      <Br />
      <StepLine steps={stepsMap} activeStep={2} />
      <Br />
      <StepLine steps={stepsMap} activeStep={3} />
    </Box>
  );
};

export const Views: Story = {
  render: () => <ViewsComponent />,
  name: 'StepLine'
};

export const ViewsWithTitle: Story = {
  render: () => <ViewsWithTitleComponent />,
  name: 'StepLine with title'
};
