import { fireEvent, render } from '@testing-library/react';
import { DOTS_TYPE } from '../Dots/constants';
import img1 from './images/1.svg';
import img2 from './images/2.svg';
import { SwiperCarousel } from './index';

const images = [img1, img2];

jest.mock('@namespace/themes', () => ({
  useGetThemeIcons: jest.fn(),
  COLOR_SCHEME: 'primary',
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getPartnerComponent: jest.fn((Component, _componentName) => Component)
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

describe('SwiperCarousel Component', () => {
  const setIsMove = jest.fn();

  it('renders SwiperCarousel with default parameters', () => {
    const { container } = render(
      <SwiperCarousel
        setIsMove={setIsMove}
        navigation={{ dots: { type: DOTS_TYPE.SMALL } }}
      >
        {images.map((image, index) => (
          <img
            key={image.toString()}
            src={image.toString()}
            alt={`Slide ${index}`}
          />
        ))}
      </SwiperCarousel>
    );
    expect(container).toMatchSnapshot();
  });

  it('handles left arrow click', () => {
    const { container } = render(
      <SwiperCarousel
        setIsMove={setIsMove}
        arrow={{
          name: 'icons/general/nav/back',
          leftClass: 'sliderArrowLeft',
          rightClass: '',
          background: ''
        }}
      >
        {images.map((image, index) => (
          <img
            key={image.toString()}
            src={image.toString()}
            alt={`Slide ${index}`}
          />
        ))}
      </SwiperCarousel>
    );

    const leftArrow = container.querySelector('.sliderArrowLeft');
    if (leftArrow) {
      fireEvent.click(leftArrow);
    }
    expect(container).toMatchSnapshot();
  });

  it('handles right arrow click', () => {
    const { container } = render(
      <SwiperCarousel
        arrow={{
          name: 'icons/general/nav/back',
          leftClass: '',
          rightClass: 'sliderArrowRight',
          background: ''
        }}
      >
        {images.map((image, index) => (
          <img
            key={image.toString()}
            src={image.toString()}
            alt={`Slide ${index}`}
          />
        ))}
      </SwiperCarousel>
    );

    const rightArrow = container.querySelector('.sliderArrowRight');
    if (rightArrow) {
      fireEvent.click(rightArrow);
    }
    expect(container).toMatchSnapshot();
  });
});
