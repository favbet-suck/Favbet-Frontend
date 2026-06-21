export const getSelectFieldLabel = (type?: 'IBAN' | 'bankCard' | 'phone') => {
  if (type === 'IBAN') {
    return 'web.balance.iban.title';
  }

  if (type === 'bankCard') {
    return 'web.balance.card.title';
  }

  if (type === 'phone') {
    return 'web.balance.phonenumber.title';
  }

  return '';
};
