import { forwardRef } from 'react';
import { Location, PathMatch } from 'react-router';
import { useI18n } from '../hooks/useI18n';
import LocalizedLink, { type LocalizedLinkProps } from './LocalizedLink';

type LocalizedNavLinkProps = LocalizedLinkProps;

const LocalizedNavLink = forwardRef<HTMLAnchorElement, LocalizedNavLinkProps>(
  ({ isActive, ...rest }, ref) => {
    const { language } = useI18n();

    const modifiedIsActive = isActive
      ? (match: PathMatch<string> | null, location: Location) =>
          isActive(match, {
            ...location,
            pathname:
              location.pathname.indexOf('/') === 0
                ? location.pathname.replace(`/${language}`, '')
                : location.pathname.replace(`${language}`, '')
          })
      : undefined;

    return <LocalizedLink isActive={modifiedIsActive} ref={ref} {...rest} />;
  }
);

LocalizedNavLink.displayName = 'LocalizedNavLink';

export default LocalizedNavLink;
