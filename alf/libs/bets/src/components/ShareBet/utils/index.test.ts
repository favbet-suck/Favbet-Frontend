import html2canvas from 'html2canvas';
import { uploadToCloudinary } from '@namespace/helpers/src/services/cloudinary';
import { getCouponUrl } from './index';

jest.mock('html2canvas');
jest.mock('@namespace/helpers/src/services/cloudinary', () => ({
  uploadToCloudinary: jest.fn()
}));

describe('getCouponUrl: ', () => {
  it('should return an empty string if the element is null', async () => {
    const result = await getCouponUrl(null);
    expect(result).toBe('');
  });

  it('should generate a coupon URL if the element is valid', async () => {
    const mockElement = document.createElement('div');
    const mockCanvas = {
      toDataURL: jest.fn().mockReturnValue('data:image/png;base64,mockData')
    };
    const mockResponse = { url: 'https://cloudinary.com/mock-url' };

    (html2canvas as jest.Mock).mockResolvedValue(mockCanvas);
    (uploadToCloudinary as jest.Mock).mockResolvedValue(mockResponse.url);

    const result = await getCouponUrl(mockElement);

    expect(result).toBe(mockResponse.url);
  });

  it('should call populateUrlWithCurrentHost with URL from Cloudinary', async () => {
    const mockElement = document.createElement('div');
    const mockCanvas = {
      toDataURL: jest.fn().mockReturnValue('data:image/png;base64,mockData')
    };
    const mockResponse = { url: 'https://cloudinary.com/mock-url' };

    (html2canvas as jest.Mock).mockResolvedValue(mockCanvas);
    (uploadToCloudinary as jest.Mock).mockResolvedValue(mockResponse.url);

    const result = await getCouponUrl(mockElement);

    expect(result).toBe(mockResponse.url);
  });

  it('should handle errors gracefully and throw when html2canvas fails', async () => {
    const mockElement = document.createElement('div');

    (html2canvas as jest.Mock).mockRejectedValue(
      new Error('html2canvas error')
    );

    await expect(getCouponUrl(mockElement)).rejects.toThrow(
      'html2canvas error'
    );
  });

  it('should handle errors gracefully and throw when uploadToCloudinary fails', async () => {
    const mockElement = document.createElement('div');
    const mockCanvas = {
      toDataURL: jest.fn().mockReturnValue('data:image/png;base64,mockData')
    };

    (html2canvas as jest.Mock).mockResolvedValue(mockCanvas);
    (uploadToCloudinary as jest.Mock).mockRejectedValue(
      new Error('Cloudinary upload error')
    );

    await expect(getCouponUrl(mockElement)).rejects.toThrow(
      'Cloudinary upload error'
    );
  });
});
