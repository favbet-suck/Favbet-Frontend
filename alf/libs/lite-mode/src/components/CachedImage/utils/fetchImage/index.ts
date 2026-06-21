export const fetchImage = async ({
  src,
  cacheMode,
  onResult,
  onError
}: {
  src: string;
  cacheMode: RequestCache;
  onResult: (result: { objectUrl: string | null; fetchTried: boolean }) => void;
  onError?: () => void;
}) => {
  try {
    const response = await fetch(src, {
      method: 'GET',
      cache: cacheMode,
      mode: 'same-origin'
    });
    if (response.ok) {
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      onResult({ objectUrl: url, fetchTried: false });
    } else {
      onResult({ objectUrl: null, fetchTried: true });
    }
  } catch {
    onError?.();
    onResult({ objectUrl: null, fetchTried: true });
  }
};
