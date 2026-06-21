import { render } from '@testing-library/react';
import FormFieldError from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ ...props }) => global.mockComponent('AText')(props),
  Tooltip: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props} data-testid="tooltip-test">
      {children}
    </div>
  )
}));

describe('forms/src/common/FormFieldError', () => {
  it('should render without props', () => {
    const { container } = render(<FormFieldError>error</FormFieldError>);
    expect(container).toMatchSnapshot();
  });

  it('should render tooltip comp', () => {
    const { container, getByTestId } = render(
      <FormFieldError withTooltip={true}>error</FormFieldError>
    );
    expect(getByTestId('tooltip-test')).toBeTruthy();
    expect(container).toMatchSnapshot();
  });
});
