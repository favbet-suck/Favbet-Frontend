import { fireEvent, render } from '@testing-library/react';
import { BonusImage } from './index';

import styles from '../../index.module.css';

jest.mock('@namespace/themes', () => ({
  useGetImage: jest.fn().mockReturnValue(() => 'bonusPlaceholder'),
  getThemesComponent: jest.fn()
}));

jest.mock('@namespace/bonuses', () => ({
  useBonusImageUrl: jest
    .fn()
    .mockReturnValue({ accentImageUrl: 'test-image.jpg' }),
  bonusesActions: {},
  useBonusesStore: jest.fn().mockReturnValue({})
}));

describe('libs/bonuses/common/BonusCard/components/BonusImage', () => {
  test('Displays `imageUrl` by default', () => {
    const { getByAltText } = render(
      <BonusImage bonus={{}} oldImageUrl="test-image.jpg" status="active" />
    );
    const image = getByAltText('bonusImage');

    expect(image).toHaveAttribute('src', 'test-image.jpg');
  });

  test('Shows `placeholderImageSrc` if the image has not loaded', () => {
    const { getByAltText } = render(
      <BonusImage bonus={{}} oldImageUrl="test-image.jpg" status="active" />
    );
    const image = getByAltText('bonusImage');

    fireEvent.error(image);

    expect(image).toHaveAttribute(
      'src',
      '/images/bonuses/bonusPlaceholder.svg'
    );
  });

  test('Correctly applies classes by `status`', () => {
    const { getByAltText } = render(
      <BonusImage bonus={{}} oldImageUrl="test-image.jpg" status="expired" />
    );
    const image = getByAltText('bonusImage');

    expect(image).toHaveClass(styles.image);
    expect(image).toHaveClass(styles.image_expired);
  });
});
