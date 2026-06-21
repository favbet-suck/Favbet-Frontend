import { forwardRef } from 'react';
import {
  LinkProps,
  Location,
  NavLink,
  NavLinkProps,
  PathMatch,
  useLocation,
  useMatch
} from 'react-router';
import { isFunction, isString } from 'lodash-es';
import {
  addSlashToPathEnd,
  getIsExternalUrl,
  useModifyIfRouteShouldBeInModal
} from '@namespace/helpers';
import useHiddenLanguageInUrl from '../hooks/useHiddenLanguageInUrl';
import { useI18n } from '../hooks/useI18n';

type ModifiedToObject = {
  pathname?: string;
  state?: string;
};

const buildLink = (
  language: string,
  path = '',
  isHiddenLanguageInUrl: boolean
) => {
  if (isHiddenLanguageInUrl) {
    return addSlashToPathEnd(path);
  }
  const langSeparator = path.indexOf('/') === 0;
  const checkedPath = `/${language}${!langSeparator ? '/' : ''}${path}`;
  return addSlashToPathEnd(checkedPath);
};

export type LocalizedLinkProps = LinkProps &
  NavLinkProps & {
    isActive?: (match: PathMatch<string> | null, location: Location) => boolean;
    activeClassName?: string;
    'data-role'?: string;
    className?: string;
  };

const LocalizedLink = forwardRef<HTMLAnchorElement, LocalizedLinkProps>(
  (
    {
      to = '',
      isActive: isActiveProp,
      activeClassName = '',
      'data-role': dataRole,
      ...rest
    },
    ref
  ) => {
    const { language } = useI18n();
    const location = useLocation();
    const isHiddenLanguageInUrl = useHiddenLanguageInUrl();
    const modifyIfRouteShouldBeInModal = useModifyIfRouteShouldBeInModal();
    const match = useMatch(to as string);

    const isActive = isActiveProp ? isActiveProp(match, location) : !!match;

    const modRest = {
      ...(getIsExternalUrl(to as string)
        ? {
            target: '_blank',
            rel: 'nofollow'
          }
        : {}),
      'data-role': dataRole,
      ...rest,
      ref
    };

    let modifiedTo;
    if (isString(to)) {
      if (to.includes('*withoutLang')) {
        const [link] = to.split('*');
        // eslint-disable-next-line jsx-a11y/anchor-has-content
        return <a href={link} {...modRest} />;
      }

      if (
        to.includes('https') ||
        to.includes('http') ||
        to.includes('mailto:')
      ) {
        // eslint-disable-next-line jsx-a11y/anchor-has-content
        return <a href={to} {...modRest} />;
      }
      modifiedTo = buildLink(language, to, isHiddenLanguageInUrl);
    } else if (isFunction(to)) {
      modifiedTo = (l: object) =>
        to({
          ...l,
          pathname: buildLink(
            language,
            location.pathname,
            isHiddenLanguageInUrl
          )
        });
    } else {
      modifiedTo = {
        ...to,
        pathname: to
          ? buildLink(language, to.pathname, isHiddenLanguageInUrl)
          : '/'
      };
    }

    const validTo = modifyIfRouteShouldBeInModal(
      isString(modifiedTo)
        ? modifiedTo
        : (modifiedTo as ModifiedToObject)?.pathname || ''
    );

    const state = (modifiedTo as ModifiedToObject)?.state;

    const { className, ...restProps } = modRest;

    return (
      <NavLink
        suppressHydrationWarning={true}
        to={validTo}
        state={state}
        className={(p) => {
          const styleIsActive = isActiveProp ? isActive : p.isActive;

          return `${className || ''}${
            styleIsActive && activeClassName ? ` ${activeClassName}` : ''
          }`;
        }}
        {...restProps}
      />
    );
  }
);

LocalizedLink.displayName = 'LocalizedLink';

export default LocalizedLink;
