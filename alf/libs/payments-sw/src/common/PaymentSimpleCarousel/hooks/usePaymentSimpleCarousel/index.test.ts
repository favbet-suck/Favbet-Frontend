import { act, renderHook } from '@testing-library/react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useHistory } from '@namespace/router';
import { useColorScheme } from '@namespace/themes';
import { PAYMENT_TYPES } from '../../../../constants';
import {
  useApplePay,
  usePaymentCarouselNavigationLinks,
  usePaymentOptionsCarousel
} from '../../../../hooks';
import { usePaymentsStore } from '../../../../store';
import { filterCarouselSlides } from '../../../../utils/filterCarouselSlides';
import { usePaymentSimpleCarousel } from './index';

jest.mock('@namespace/themes', () => ({
  ...jest.requireActual('@namespace/themes'),
  useColorScheme: jest.fn()
}));
jest.mock('@namespace/analytics');
jest.mock('@namespace/router');
jest.mock('../../../../hooks');
jest.mock('../../../../utils/filterCarouselSlides');

describe('usePaymentSimpleCarousel', () => {
  beforeEach(() => {
    (useColorScheme as jest.Mock).mockReturnValue({
      colorScheme: { selectedColorMode: 'light' }
    });

    (useLogAmplitude as jest.Mock).mockReturnValue(jest.fn());

    (useHistory as jest.Mock).mockReturnValue({
      push: jest.fn()
    });

    usePaymentsStore.setState({
      activePaymentType: PAYMENT_TYPES.DEPOSIT,
      applePayScriptInjectionStatus: 'idle'
    });

    (usePaymentOptionsCarousel as jest.Mock).mockReturnValue({
      paymentOptions: [
        {
          id: 1,
          icon: 'icon1',
          carousel: { icon: 'carouselIcon1', iconDark: 'carouselIconDark1' }
        },
        {
          id: 2,
          icon: 'icon2',
          carousel: { icon: 'carouselIcon2', iconDark: 'carouselIconDark2' }
        }
      ],
      selectedPaymentOptionId: 1,
      onSelect: jest.fn()
    });

    (usePaymentCarouselNavigationLinks as jest.Mock).mockReturnValue([
      {
        name: 'Navigation Link 1',
        link: '/navigation-link-1'
      },
      {
        name: 'Navigation Link 2',
        link: '/navigation-link-2'
      }
    ]);

    jest.mocked(useApplePay).mockReturnValue({
      isApplePayAvailableViaExternalScript: false,
      isApplePayAvailableViaNativeAPI: false,
      isApplePayScriptInjectionRequired: false
    });

    (filterCarouselSlides as jest.Mock).mockImplementation(
      ({ paymentOptions }) => paymentOptions ?? []
    );
  });

  it('should call filterCarouselSlides to remove non-actual payment systems', () => {
    renderHook(() => usePaymentSimpleCarousel());

    expect(filterCarouselSlides).toHaveBeenCalledTimes(1);
  });

  it('should return slidesData correctly', () => {
    const expected = [
      {
        id: 1,
        icon: 'icon1',
        carousel: { icon: 'carouselIcon1', iconDark: 'carouselIconDark1' }
      },
      {
        id: 2,
        icon: 'icon2',
        carousel: { icon: 'carouselIcon2', iconDark: 'carouselIconDark2' }
      },
      {
        name: 'Navigation Link 1',
        link: '/navigation-link-1'
      },
      {
        name: 'Navigation Link 2',
        link: '/navigation-link-2'
      }
    ];

    const { result } = renderHook(() => usePaymentSimpleCarousel());

    expect(result.current.slidesData).toEqual(expected);
  });

  it('should return selectedSlide correctly', () => {
    const expected = {
      id: 1,
      icon: 'icon1',
      carousel: { icon: 'carouselIcon1', iconDark: 'carouselIconDark1' }
    };

    const { result } = renderHook(() => usePaymentSimpleCarousel());

    expect(result.current.selectedSlide).toEqual(expected);
  });

  it('should call onSelect with correct id when onSlideSelect is called', () => {
    const expected = 2;
    const { result } = renderHook(() => usePaymentSimpleCarousel());

    act(() => {
      result.current.onSlideSelect({ index: 1 });
    });

    expect(usePaymentOptionsCarousel().onSelect).toHaveBeenCalledWith(expected);
  });

  it('should not call onSelect when serviceId equals selectedPaymentMethodId', () => {
    const mockOnSelect = jest.fn();

    (usePaymentOptionsCarousel as jest.Mock).mockReturnValue({
      paymentOptions: [
        {
          serviceId: 1,
          icon: 'icon1',
          carousel: { icon: 'carouselIcon1', iconDark: 'carouselIconDark1' }
        },
        {
          serviceId: 2,
          icon: 'icon2',
          carousel: { icon: 'carouselIcon2', iconDark: 'carouselIconDark2' }
        }
      ],
      selectedPaymentOptionId: 1,
      onSelect: mockOnSelect
    });

    const { result } = renderHook(() => usePaymentSimpleCarousel());

    act(() => {
      result.current.onSlideSelect({ index: 0 });
    });

    expect(mockOnSelect).not.toHaveBeenCalled();
  });

  it('should return correct icon for light mode when getSlideIcon is called', () => {
    const { result } = renderHook(() => usePaymentSimpleCarousel());

    const icon = result.current.getSlideIcon(1);

    expect(icon).toEqual('carouselIcon1');
  });

  it('should return correct icon for dark mode when getSlideIcon is called', () => {
    const expected = 'carouselIconDark1';

    (useColorScheme as jest.Mock).mockReturnValue({
      colorScheme: { selectedColorMode: 'dark' }
    });

    const { result } = renderHook(() => usePaymentSimpleCarousel());

    const icon = result.current.getSlideIcon(1);

    expect(icon).toEqual(expected);
  });

  it('should return empty array for slidesData when paymentOptions and navigationLinks are empty', () => {
    const expected: unknown[] = [];

    (usePaymentCarouselNavigationLinks as jest.Mock).mockReturnValue([]);

    (usePaymentOptionsCarousel as jest.Mock).mockReturnValue({
      paymentOptions: [],
      selectedPaymentOptionId: 1,
      onSelect: jest.fn()
    });

    const { result } = renderHook(() => usePaymentSimpleCarousel());

    expect(result.current.slidesData).toEqual(expected);
  });

  it('should return undefined for selectedSlide when selectedPaymentOptionId does not match any id', () => {
    (usePaymentOptionsCarousel as jest.Mock).mockReturnValue({
      paymentOptions: [
        {
          id: 1,
          icon: 'icon1',
          carousel: { icon: 'carouselIcon1', iconDark: 'carouselIconDark1' }
        },
        {
          id: 2,
          icon: 'icon2',
          carousel: { icon: 'carouselIcon2', iconDark: 'carouselIconDark2' }
        }
      ],
      selectedPaymentOptionId: 3,
      onSelect: jest.fn()
    });

    const { result } = renderHook(() => usePaymentSimpleCarousel());

    expect(result.current.selectedSlide).not.toBeDefined();
  });

  it('should return empty string for icon when slide icon and carousel icons are missing', () => {
    const expected = '';

    (usePaymentOptionsCarousel as jest.Mock).mockReturnValue({
      paymentOptions: [
        {
          id: 1,
          icon: '',
          carousel: {}
        }
      ],
      selectedPaymentOptionId: 1,
      onSelect: jest.fn()
    });

    const { result } = renderHook(() => usePaymentSimpleCarousel());

    const icon = result.current.getSlideIcon(1);

    expect(icon).toEqual(expected);
  });

  it('should call onSelect with the first id if selectedSlide is undefined and slidesData is not empty', () => {
    const mockOnSelect = jest.fn();
    const expected = 1;

    (usePaymentOptionsCarousel as jest.Mock).mockReturnValue({
      paymentOptions: [
        {
          id: 1,
          icon: 'icon1',
          carousel: { icon: 'carouselIcon1', iconDark: 'carouselIconDark1' }
        },
        {
          id: 2,
          icon: 'icon2',
          carousel: { icon: 'carouselIcon2', iconDark: 'carouselIconDark2' }
        }
      ],
      selectedPaymentOptionId: 3,
      onSelect: mockOnSelect
    });

    renderHook(() => usePaymentSimpleCarousel());

    expect(mockOnSelect).toHaveBeenCalledWith(expected);
  });

  it('should not call onSelect if selectedSlide is defined', () => {
    const mockOnSelect = jest.fn();

    (usePaymentOptionsCarousel as jest.Mock).mockReturnValue({
      paymentOptions: [
        {
          id: 1,
          icon: 'icon1',
          carousel: { icon: 'carouselIcon1', iconDark: 'carouselIconDark1' }
        },
        {
          id: 2,
          icon: 'icon2',
          carousel: { icon: 'carouselIcon2', iconDark: 'carouselIconDark2' }
        }
      ],
      selectedPaymentOptionId: 1,
      onSelect: mockOnSelect
    });

    renderHook(() => usePaymentSimpleCarousel());

    expect(mockOnSelect).not.toHaveBeenCalled();
  });

  it('should not call onSelect if slidesData is empty', () => {
    const mockOnSelect = jest.fn();

    (usePaymentOptionsCarousel as jest.Mock).mockReturnValue({
      paymentOptions: [],
      selectedPaymentOptionId: 1,
      onSelect: mockOnSelect
    });

    renderHook(() => usePaymentSimpleCarousel());

    expect(mockOnSelect).not.toHaveBeenCalled();
  });

  it('should call logAmplitude with correct action when onSlideSelect is called with navigation slide', () => {
    const mockLogAmplitude = jest.fn();
    (useLogAmplitude as jest.Mock).mockReturnValue(mockLogAmplitude);

    const mockPush = jest.fn();
    (useHistory as jest.Mock).mockReturnValue({ push: mockPush });

    const { result } = renderHook(() => usePaymentSimpleCarousel());

    act(() => {
      result.current.onSlideSelect({ index: 2 });
    });

    expect(mockLogAmplitude).toHaveBeenCalledWith({
      actionName: LOG_ACTIONS.DEPOSIT_PAYMENT_METHOD_SELECT
    });
  });

  it('should call push with correct link when onSlideSelect is called with navigation slide', () => {
    const mockPush = jest.fn();
    (useHistory as jest.Mock).mockReturnValue({ push: mockPush });

    const { result } = renderHook(() => usePaymentSimpleCarousel());

    act(() => {
      result.current.onSlideSelect({ index: 2 });
    });

    expect(mockPush).toHaveBeenCalled();
  });

  it('should use correct log action for withdrawal type', () => {
    const mockLogAmplitude = jest.fn();
    (useLogAmplitude as jest.Mock).mockReturnValue(mockLogAmplitude);

    usePaymentsStore.setState({
      activePaymentType: PAYMENT_TYPES.WITHDRAW,
      applePayScriptInjectionStatus: 'idle'
    });

    const { result } = renderHook(() => usePaymentSimpleCarousel());

    act(() => {
      result.current.onSlideSelect({ index: 2 });
    });

    expect(mockLogAmplitude).toHaveBeenCalledWith({
      actionName: LOG_ACTIONS.WITHDRAW_PAYMENT_METHOD_SELECT
    });
  });

  it('should call filterCarouselSlides with correct params', () => {
    renderHook(() => usePaymentSimpleCarousel());

    expect(filterCarouselSlides).toHaveBeenCalledWith({
      paymentOptions: expect.arrayContaining([
        expect.objectContaining({ id: 1 }),
        expect.objectContaining({ id: 2 }),
        expect.objectContaining({ name: 'Navigation Link 1' }),
        expect.objectContaining({ name: 'Navigation Link 2' })
      ]),
      applePayScriptInjectionStatus: 'idle',
      isApplePayAvailableViaExternalScript: false,
      isApplePayAvailableViaNativeAPI: false
    });
  });

  it('should combine payment options and navigation links in slidesData', () => {
    const { result } = renderHook(() => usePaymentSimpleCarousel());

    expect(result.current.slidesData).toHaveLength(4);
    expect(result.current.slidesData[2]).toEqual({
      name: 'Navigation Link 1',
      link: '/navigation-link-1'
    });
  });
});
