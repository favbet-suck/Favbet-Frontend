import { useOtherSettings } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';

export const useSupportMail = () => {
  const id = useUserStore('id');

  const { payments = {} } = useOtherSettings();
  const {
    supportServiceEmail = '',
    supportServiceEmailSubject = 'Підтвердження платіжного засобу (Акаунт №'
  } = payments;

  const supportMailWithSubject = `${supportServiceEmail}?subject=${supportServiceEmailSubject}${id})`;

  return supportMailWithSubject;
};
