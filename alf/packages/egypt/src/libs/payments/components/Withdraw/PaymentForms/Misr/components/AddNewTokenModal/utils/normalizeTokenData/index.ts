export const normalizeTokenData = <T extends object>(data: T): T =>
  Object.fromEntries(
    Object.entries(data).map(([key, value]) => {
      if (key === 'phoneNumber' && typeof value === 'string') {
        return [key, value.replace(/\s/g, '').replace(/^\+/, '')];
      }
      if (
        (key === 'cardNumber' || key === 'iban') &&
        typeof value === 'string'
      ) {
        return [key, value.replace(/\s/g, '')];
      }
      return [key, value];
    })
  ) as T;
