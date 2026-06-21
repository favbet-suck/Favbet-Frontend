import { COLOR_SCHEME_DARK } from '@namespace/helpers';
import useColorScheme from '../useColorScheme';

const useGetImage = () => {
  const {
    colorScheme: { selectedColorMode }
  } = useColorScheme();

  const isDark = selectedColorMode === COLOR_SCHEME_DARK;

  const getImgUrl = (light?: string, dark?: string) => {
    if (isDark && dark) {
      return dark;
    }

    return light || dark || '';
  };

  return getImgUrl;
};

export default useGetImage;
