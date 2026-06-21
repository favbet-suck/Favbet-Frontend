import { ReactEventHandler, useCallback, useState } from 'react';

export const useHandleImageLoad = () => {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const handleImageLoad = useCallback<ReactEventHandler<HTMLImageElement>>(
    async (e) => {
      const img = e.target as HTMLImageElement;

      if (img.complete) {
        setIsImageLoaded(true);
      }
    },
    []
  );

  return { isImageLoaded, handleImageLoad };
};
