export const getAddNewTokenButtonTitle = (
  type?: 'IBAN' | 'bankCard' | 'phone'
) => {
  if (type === 'IBAN') {
    return 'web.balance.iban.add.title';
  }

  if (type === 'bankCard') {
    return 'web.balance.card.add.title';
  }

  if (type === 'phone') {
    return 'web.balance.phonenumber.add.title';
  }

  return '';
};
