import { render } from '@testing-library/react';
import { VerificationFormLabel } from './index';

jest.mock('@namespace/icons2', () => ({
  Image: jest.fn(({ name, height, alt }) => (
    <img src={name} alt={alt} style={{ height }} />
  )),
  Icon: jest.fn(({ name, size, alt, color }) => (
    <i data-testid={name} className={size} title={alt} style={{ color }} />
  ))
}));

describe('VerificationFormLabel', () => {
  const text = 'test method';
  const image = '/test-img';
  const icon = '/test-icon';
  const color = 'red';

  it('renders the text correctly', () => {
    const { getByText } = render(<VerificationFormLabel text={text} />);

    expect(getByText(text)).toBeInTheDocument();
  });

  it('renders the image when image prop is provided', () => {
    const { container } = render(
      <VerificationFormLabel text={text} image={image} />
    );

    expect(container).toMatchSnapshot();
  });

  it('renders the icon when icon prop is provided', () => {
    const { container } = render(
      <VerificationFormLabel text={text} icon={icon} color={color} />
    );

    expect(container).toMatchSnapshot();
  });
});
