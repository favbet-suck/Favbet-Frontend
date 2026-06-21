import apiRoutes from '../apiRoutes';

export const uploadDocuments = (files: File[] = []) => {
  const formData = new FormData();
  files.forEach((file) => formData.append('upload', file));

  return fetch(apiRoutes.uploadDocuments, {
    method: 'POST',
    body: formData,
    // DO NOT set Content-Type manually here!
    credentials: 'include'
  })
    .then(async (response) => {
      if (response.ok) {
        return await response.json();
      }

      return {
        type: 'error',
        status: response.status
      };
    })
    .catch((error) => ({
      type: 'error',
      error
    }));
};
