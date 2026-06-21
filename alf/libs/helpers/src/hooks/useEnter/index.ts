import useListener from '../useListener';

const useEnter = (callback: (e: KeyboardEvent) => void) => {
  useListener('keypress', (e) => {
    if (e.key === 'Enter') {
      callback(e);
    }
  });
};

export default useEnter;
