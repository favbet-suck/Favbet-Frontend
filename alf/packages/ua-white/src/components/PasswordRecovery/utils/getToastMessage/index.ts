export const getToastMessage = (index: number) => {
  if (index === 0) {
    return 'web.forgotpassword.email.toast.emailexists';
  }
  if (index === 1) {
    return 'web.forgotpassword.phone.toast.numberexists';
  }
  return '';
};
