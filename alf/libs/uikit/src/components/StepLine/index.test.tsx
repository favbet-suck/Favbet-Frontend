import { render } from '@testing-library/react';
import { StepLine } from '.';

describe('StepLine component', () => {
  const steps = [
    { type: 'step1', config: { title: 'Step One' }, 'data-role': 'step' },
    { type: 'step2', config: { title: 'Step Two' }, 'data-role': 'step' },
    { type: 'step3', config: { title: 'Step Three' }, 'data-role': 'step' }
  ];

  it('renders step containers with correct data-role values', () => {
    const { container } = render(<StepLine steps={steps} activeStep={1} />);
    const step1 = container.querySelector('[data-role="step-1-container"]');

    expect(step1).toBeInTheDocument();
  });
  it('renders step containers with correct data-role data-role="step-1-container values', () => {
    const { container } = render(<StepLine steps={steps} activeStep={2} />);
    const step2 = container.querySelector('[data-role="step-2-container"]');

    expect(step2).toBeInTheDocument();
  });
  it('renders step containers with correct data-role data-role="step--container values', () => {
    const { container } = render(<StepLine steps={steps} activeStep={3} />);
    const step3 = container.querySelector('[data-role="step-3-container"]');

    expect(step3).toBeInTheDocument();
  });
});
