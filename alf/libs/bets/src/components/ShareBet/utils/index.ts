import html2canvas from 'html2canvas';
import { uploadToCloudinary } from '@namespace/helpers/src/services/cloudinary';

export const createAndOpenUrl = (url: string) => {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.click();
};

export const getCouponUrl = async (
  element: HTMLElement | null
): Promise<string> => {
  if (element) {
    const canvas = await html2canvas(element);
    const dataUrl = canvas.toDataURL();

    const formData = new FormData();
    formData.append('upload_preset', 'coupon');
    formData.append('file', dataUrl);

    const url = await uploadToCloudinary(formData);

    if (url) {
      return url;
    }
  }

  return '';
};
