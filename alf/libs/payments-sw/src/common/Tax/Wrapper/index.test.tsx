import type { JSX } from 'react';
import { render } from '@testing-library/react';
import { Wrapper } from './index';

jest.mock('@alf/uikit', () => ({
  ...jest.requireActual('@alf/uikit'),
  Accordion: jest.fn(({ children, ...props }: { children: JSX.Element }) => (
    <div {...props} data-testid="Accordion">
      {children}
    </div>
  ))
}));

describe('Wrapper', () => {
  it('renders without Accordion when withAccordion is false', () => {
    const { getByText } = render(
      <Wrapper withAccordion={false} textSize="m">
        <div>Child Content</div>
      </Wrapper>
    );

    expect(getByText('Child Content')).toBeInTheDocument();
  });

  it('renders with Accordion when withAccordion is true', () => {
    const { getByTestId } = render(
      <Wrapper withAccordion={true} textSize="m">
        <div>Child Content</div>
      </Wrapper>
    );

    expect(getByTestId('Accordion')).toBeInTheDocument();
  });
});
