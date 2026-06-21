export const formatIban = (iban: string) =>
  iban.replace(/^(.{2})(.{2})(.{4})(.{4})(.*)$/, '$1 $2 $3 $4 $5');
