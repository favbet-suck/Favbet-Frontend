import { z } from 'zod';
import { SiteSettingsSchema } from '@namespace/cms/src/storeSettings/schema';
import { logError } from '../validateSchema';
import { assertDefaults } from './assertDefaults';
import { validateSettingsSchema } from '.';

jest.mock('../validateSchema', () => ({
  logError: jest.fn()
}));

describe('validateSettingsSchema', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const TestSchema = z
    .object({
      foo: z.string().default('defaultFoo'),
      bar: z.number().default(10)
    })
    .passthrough()
    .default({});

  it('should return a successful parse when valid data is provided', () => {
    const validData = { foo: 'hello', bar: 42 };
    const result = validateSettingsSchema(TestSchema, validData);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.foo).toBe('hello');
      expect(result.data.bar).toBe(42);
    }
    expect(logError).not.toHaveBeenCalled();
  });

  it('should return a successful parse when valid data is provided and extra data provided', () => {
    const validData = { foo: 'hello', bar: 42, extra: 'extra' };
    const result = validateSettingsSchema(TestSchema, validData);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.foo).toBe('hello');
      expect(result.data.bar).toBe(42);

      expect(result.data.extra).toBe('extra');
    }
    expect(logError).not.toHaveBeenCalled();
  });

  it('should PATCH invalid data with default value (foo)', () => {
    const invalidData = {
      foo: 123,
      bar: 10
    };
    const result = validateSettingsSchema(TestSchema, invalidData);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.foo).toBe('defaultFoo');
      expect(result.data.bar).toBe(10);
    }
    expect(logError).toHaveBeenCalledTimes(1);
  });

  it('should handle nested object validation and PATCHING', () => {
    const NestedSchema = z.object({
      nested: z
        .object({
          a: z.string().default('a_default')
        })
        .default({})
    });

    const invalidData = { nested: { a: 123 } };
    const result = validateSettingsSchema(NestedSchema, invalidData);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.nested.a).toBe('a_default');
    }
    expect(logError).toHaveBeenCalled();
  });

  it('should ADD data with default value (bar)', () => {
    const invalidData = {
      foo: '123'
    };
    const result = validateSettingsSchema(TestSchema, invalidData);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.bar).toBe(10);
    }

    expect(logError).not.toHaveBeenCalled();
  });

  it('should ADD default nested object if not provided', () => {
    const NestedSchema = z.object({
      nested: z
        .object({
          a: z.string().default('a_default')
        })
        .default({})
    });

    const invalidData = {};
    const result = validateSettingsSchema(NestedSchema, invalidData);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.nested.a).toBe('a_default');
    }
    expect(logError).not.toHaveBeenCalled();
  });
});

/**
 * Schema Validation - The Site Settings schema should contain only optional or default values.
 *
 * This test confirms that the Site Settings schema does not enforce any required fields.
 * Since all fields are optional or have default values, an empty object should be considered valid.
 */
describe('Schema Validation - The Site Settings schema should contain only optional or default values', () => {
  it('should accept an empty object when all fields are optional or have defaults', () => {
    // Parsing an empty object should succeed without errors
    expect(() => SiteSettingsSchema.parse({})).not.toThrow();
  });
});

/**
 * Schema Validation - The Site Settings schema should contain only optional or default values.
 *
 * This test confirms that the Site Settings schema does not enforce any required fields.
 * Since all fields are optional or have default values even when scheme INSIDE OF INSTANCE WITH DEFAULT VALUE;
 */
describe('SiteSettings schema defaults', () => {
  it('should have defaults for all object inside array, tuple or union', () => {
    expect(() => assertDefaults(SiteSettingsSchema)).not.toThrow();
  });
});
