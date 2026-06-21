import { ReactElement } from 'react';

type LogoComponentProps = {
  src: string;
  media: string;
  className?: string;
};

const LogoComponent = ({
  src,
  media,
  className = ''
}: LogoComponentProps): ReactElement => (
  <picture>
    <source srcSet={src} media={media} />
    <img
      className={className}
      src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
      alt="site-logo"
    />
  </picture>
);

export default LogoComponent;
