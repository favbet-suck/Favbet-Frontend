type LoadWebimParams = {
  accountName: string;
};

export const loadWebim = ({ accountName }: LoadWebimParams): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (!document.getElementById('webimScript')) {
      const script = document.createElement('script');
      script.src = `https://${accountName}.webim.ru/js/button.js`;
      script.id = 'webimScript';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Webim script'));
      script.defer = true;
      document.head.append(script);
    } else {
      resolve();
    }
  });
};
