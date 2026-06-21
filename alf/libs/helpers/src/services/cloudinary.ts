import { pipe } from 'ramda';
import { asyncAttempt } from '../utils/asyncAttempt';

const CLOUD_NAME = 'dirvsjr7a';

export const populateUrlWithCurrentHost = (url: string) => {
  if (
    window.location.hostname === 'localhost' ||
    window.location.hostname.startsWith('de')
  ) {
    return url;
  }

  const urlObject = new URL(url);
  urlObject.host = window.location.host;

  return urlObject.toString();
};

const populateUrlWithTransformParams = (
  url: string,
  transformParams = 'c_scale,h_2000'
) => {
  const [urlPrefix, urlSuffix] = url.split('upload');

  return [urlPrefix, 'upload/', transformParams, urlSuffix].join('');
};

export const uploadToCloudinary = async (imageFormData: FormData) => {
  const [error, response] = await asyncAttempt(
    (formData) =>
      fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/upload`, {
        method: 'POST',
        body: formData
      }),
    imageFormData
  );

  if (error) {
    return null;
  }

  const { url } = await response.json();

  return pipe(populateUrlWithCurrentHost, populateUrlWithTransformParams)(url);
};
