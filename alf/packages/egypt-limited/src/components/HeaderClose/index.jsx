import { HeaderClose as CoreHeaderClose } from '@namespace/common';
import {
  useAuthorizationModal,
  useIsAuthInModalOpened
} from '@namespace/page-in-modal';

export const HeaderClose = () => {
  const { close } = useAuthorizationModal();

  const isModalOpened = useIsAuthInModalOpened();

  return <CoreHeaderClose onClose={close} isModalOpened={isModalOpened} />;
};
