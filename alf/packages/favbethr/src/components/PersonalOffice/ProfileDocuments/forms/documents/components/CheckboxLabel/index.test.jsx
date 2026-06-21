import { render } from '@testing-library/react';
import { CheckboxLabel } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedLink: () => 'localized-link'
}));

jest.mock('@alf/uikit', () => ({
  AText: ({ children, ...props }) => <div {...props}>{children}</div>
}));

describe('CheckboxLabel', () => {
  it('should render correct layout', () => {
    const { container } = render(<CheckboxLabel />);

    expect(container).toMatchSnapshot();
  });
});
