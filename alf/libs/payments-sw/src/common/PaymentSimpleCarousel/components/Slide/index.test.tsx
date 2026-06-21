import { render } from '@testing-library/react';
import { Slide } from './index';

describe('Slide component', () => {
  const defaultProps = {
    id: 100,
    icon: 'test-icon-url',
    name: 'Test Service',
    isSelected: false,
    inactive: false,
    width: 106
  };

  const getByDataRole = (container: HTMLElement, role: string) => {
    return container.querySelector(`[data-role="${role}"]`);
  };

  it('should apply selected class when isSelected is true', () => {
    const { container } = render(<Slide {...defaultProps} isSelected={true} />);

    const slide = getByDataRole(container, 'slide-element');

    expect(slide).toHaveClass('selected');
  });

  it('should not apply selected class when isSelected is false', () => {
    const { container } = render(
      <Slide {...defaultProps} isSelected={false} />
    );

    const slide = getByDataRole(container, 'slide-element');

    expect(slide).not.toHaveClass('selected');
  });

  it('should apply inactive class to the image when inactive is true', () => {
    const { container } = render(<Slide {...defaultProps} inactive={true} />);

    const image = getByDataRole(container, 'slide-image');

    expect(image).toHaveClass('inactive');
  });

  it('should not apply inactive class to the image when inactive is false', () => {
    const { container } = render(<Slide {...defaultProps} inactive={false} />);

    const image = getByDataRole(container, 'slide-image');

    expect(image).not.toHaveClass('inactive');
  });
});
