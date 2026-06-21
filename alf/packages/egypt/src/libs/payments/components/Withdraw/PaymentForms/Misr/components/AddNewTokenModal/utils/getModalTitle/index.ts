export const getModalTitle = (type?: 'IBAN' | 'bankCard' | 'phone') => {
  if (type === 'IBAN') {
    return 'web.balance.popup.addiban.title';
  }

  if (type === 'bankCard') {
    return 'web.balance.popup.addcard.title';
  }

  if (type === 'phone') {
    return 'web.balance.popup.addphone.title';
  }

  return '';
};
