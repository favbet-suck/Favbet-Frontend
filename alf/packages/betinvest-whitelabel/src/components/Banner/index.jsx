import { useLocation } from '@namespace/i18n';
import { Banner as CoreBanner } from '@namespace/layout';

const Banner = (props) => {
  const { pathname } = useLocation();

  if (pathname.startsWith('/casino')) {
    return null;
  }

  return <CoreBanner {...props} />;
};

export default Banner;
