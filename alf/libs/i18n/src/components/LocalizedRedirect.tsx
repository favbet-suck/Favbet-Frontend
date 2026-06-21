import { Navigate, NavigateProps } from 'react-router';
import {
  addSlashToPathEnd,
  useModifyIfRouteShouldBeInModal
} from '@namespace/helpers';
import { useGetActualPrefixForPath } from '../hooks/useGetActualPrefixForPath';
import { useI18n } from '../hooks/useI18n';

const LocalizedRedirect = ({ to = '', ...rest }: NavigateProps) => {
  const { language } = useI18n();
  const getActualPrefixForPath = useGetActualPrefixForPath();
  const modifyIfRouteShouldBeInModal = useModifyIfRouteShouldBeInModal();

  const modifiedTo = addSlashToPathEnd(
    modifyIfRouteShouldBeInModal(
      `${getActualPrefixForPath(`/${language}`)}${to}`
    )
  );

  return <Navigate replace={true} to={modifiedTo} {...rest} />;
};

export default LocalizedRedirect;
