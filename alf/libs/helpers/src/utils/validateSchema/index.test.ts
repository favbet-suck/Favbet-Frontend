import { z as ZOD } from 'zod';
import { validateScheme } from './index';

const mockSchema = ZOD.object({
  bonusId: ZOD.number(),
  bonusSum: ZOD.string(),
  activationTime: ZOD.nullable(ZOD.number()),
  expireTime: ZOD.object({
    sec: ZOD.number(),
    usec: ZOD.number()
  }),
  isWager: ZOD.boolean()
});

const mockRight = {
  bonusId: 123,
  bonusSum: '456.00',
  activationTime: null,
  expireTime: { sec: 123, usec: 234 },
  isWager: false
};

const mockNotRight = {
  bonusId: undefined,
  bonusSum: 456.0,
  activationTime: 'time',
  expireTime: { sec: 123, usec: '234' },
  isWager: null
};

describe('helpers/utils/validateZOD', () => {
  test('validateZOD safeParse right', () => {
    expect(validateScheme(mockSchema, mockRight, { name: 'userAPI' })).toEqual({
      success: true,
      data: mockRight
    });
  });

  test('validateZOD safeParse not right', () => {
    const res = validateScheme(mockSchema, mockNotRight, { name: 'userAPI' });
    expect(res.success).toBe(false);
    expect(res.error).toBeInstanceOf(ZOD.ZodError);
  });
});
