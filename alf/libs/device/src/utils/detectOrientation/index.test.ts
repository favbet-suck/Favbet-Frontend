import { Orientation } from '../../types';
import { detectOrientation } from './index';

const mockResultLandscape: Orientation = {
  isLandscape: true,
  isPortrait: false
};

const mockResultPortrait: Orientation = {
  isLandscape: false,
  isPortrait: true
};

describe('@device/utils/detectOrientation', () => {
  it('should return current device orientation', () => {
    const result = detectOrientation();

    expect(result).toEqual(mockResultLandscape);
  });

  it('should return *portrait* device orientation', () => {
    (window as Window as { innerHeight: number }).innerHeight = 1080;
    const result = detectOrientation();

    expect(result).toEqual(mockResultPortrait);
  });

  it('should detect *landscape* orientation based on window', () => {
    (window as Window as { orientation: number }).orientation = 90;

    const result = detectOrientation();

    expect(result).toEqual(mockResultLandscape);
  });

  it('should detect *portrait* orientation based on window', () => {
    (window as Window as { orientation: number }).orientation = 88;

    const result = detectOrientation();

    expect(result).toEqual(mockResultPortrait);
  });
});
