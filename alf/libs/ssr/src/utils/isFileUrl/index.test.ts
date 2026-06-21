import { isFileUrl } from './index';

describe('isFileUrl', () => {
  it('should return true for a URL ending in .jpg', () => {
    expect(isFileUrl('image.jpg')).toBe(true);
  });

  it('should return true for a URL ending in .json', () => {
    expect(isFileUrl('data.json')).toBe(true);
  });

  it('should return true for a URL ending in .png', () => {
    expect(isFileUrl('logo.png')).toBe(true);
  });

  it('should return true for a URL ending in .svg with ?url', () => {
    expect(isFileUrl('icon.svg?url')).toBe(true);
  });

  it('should return false for a URL without a file extension', () => {
    expect(isFileUrl('/home/index')).toBe(false);
  });

  it('should return false for a URL that is a directory', () => {
    expect(isFileUrl('/assets/images/')).toBe(false);
  });
});
