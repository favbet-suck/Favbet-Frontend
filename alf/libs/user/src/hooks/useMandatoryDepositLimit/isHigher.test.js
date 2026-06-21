import { isHigher } from './isHigher';

describe('isHigher', () => {
  const notificationsTypesByPriorities = [
    'LOW_PRIORITY',
    'UNVERIFIED_USER',
    'HIGH_PRIORITY',
    'MANDATORY_DEPOSIT_LIMIT'
  ];

  it('should return true if value1 is higher than value2', () => {
    const result = isHigher(
      notificationsTypesByPriorities,
      'UNVERIFIED_USER',
      'MANDATORY_DEPOSIT_LIMIT'
    );

    expect(result).toEqual(true);
  });

  it('should return false if value1 is lower than value2', () => {
    const result = isHigher(
      notificationsTypesByPriorities,
      'MANDATORY_DEPOSIT_LIMIT',
      'UNVERIFIED_USER'
    );

    expect(result).toEqual(false);
  });

  it('should return false if value1 is missing', () => {
    const result = isHigher(
      notificationsTypesByPriorities,
      'NON_EXISTENT',
      'MANDATORY_DEPOSIT_LIMIT'
    );

    expect(result).toEqual(false);
  });

  it('should return false if value2 is missing', () => {
    const result = isHigher(
      notificationsTypesByPriorities,
      'UNVERIFIED_USER',
      'NON_EXISTENT'
    );

    expect(result).toEqual(false);
  });

  it('should return false if both values are missing', () => {
    const result = isHigher(
      notificationsTypesByPriorities,
      'NON_EXISTENT1',
      'NON_EXISTENT2'
    );

    expect(result).toEqual(false);
  });
});
