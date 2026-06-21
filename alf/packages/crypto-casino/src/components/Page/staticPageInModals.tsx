import {
  LoginModal,
  PasswordRecoveryModal,
  RegisterModal
} from '../AuthorizationModals';
import { PaymentModals } from '../PaymentModals';

export const STATIC_PAGES_IN_MODAL = {
  '/login-modal': LoginModal,
  '/short-register-modal': RegisterModal,
  '/forgot-password-modal': PasswordRecoveryModal,
  '/deposit-modal': PaymentModals
};
