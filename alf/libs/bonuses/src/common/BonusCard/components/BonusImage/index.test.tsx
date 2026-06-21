import { fireEvent, render, screen } from '@testing-library/react';
import { useGetImage } from '@namespace/themes';
import { useBonusImageUrl } from '../../../../hooks/useBonusImageUrl';
import { normalizedCrmFundsBonus } from '../../../../mocks';
import BonusImage from './index';

jest.mock('@namespace/themes', () => ({
  useGetImage: jest.fn(() => jest.fn())
}));

jest.mock('../../../../hooks/useBonusImageUrl', () => ({
  useBonusImageUrl: jest.fn()
}));

describe('BonusImage', () => {
  const mockGetImage = useGetImage as jest.Mock;
  const mockUseBonusImageUrl = useBonusImageUrl as jest.Mock;

  const defaultProps = {
    bonus: normalizedCrmFundsBonus,
    oldImageUrl: 'old-image.png'
  };

  beforeEach(() => {
    mockGetImage.mockReturnValue(() => 'bonusPlaceholder');
    mockUseBonusImageUrl.mockReturnValue({
      accentImageUrl: 'bonus-image.png'
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render image with correct src and attributes', () => {
    render(<BonusImage {...defaultProps} />);

    const image = screen.getByTestId('bonus-image');
    expect(image).toHaveAttribute('src', 'bonus-image.png');
    expect(image).toHaveAttribute('alt', 'bonusImage');
    expect(image).toHaveAttribute('data-role', 'bonus-image');
  });

  it('should call useBonusImageUrl with correct parameters', () => {
    render(<BonusImage {...defaultProps} />);

    expect(mockUseBonusImageUrl).toHaveBeenCalledWith(
      normalizedCrmFundsBonus,
      'old-image.png'
    );
  });

  it('should show placeholder image on error', () => {
    render(<BonusImage {...defaultProps} />);

    const image = screen.getByTestId('bonus-image');
    fireEvent.error(image);

    expect(image).toHaveAttribute(
      'src',
      '/images/bonuses/bonusPlaceholder.png'
    );
  });

  it('should call useGetImage for placeholder', () => {
    const mockGetImgFunction = jest.fn().mockReturnValue('bonusPlaceholder');
    mockGetImage.mockReturnValue(mockGetImgFunction);

    render(<BonusImage {...defaultProps} />);

    const image = screen.getByTestId('bonus-image');
    fireEvent.error(image);

    expect(mockGetImage).toHaveBeenCalled();
    expect(mockGetImgFunction).toHaveBeenCalledWith(
      'bonusPlaceholderLight',
      'bonusPlaceholderDark'
    );
  });

  it('should maintain original image when no error occurs', () => {
    render(<BonusImage {...defaultProps} />);

    const image = screen.getByTestId('bonus-image');
    expect(image).toHaveAttribute('src', 'bonus-image.png');

    // Verify image hasn't changed to placeholder
    expect(image).not.toHaveAttribute(
      'src',
      '/images/bonuses/bonusPlaceholder.png'
    );
  });
});
