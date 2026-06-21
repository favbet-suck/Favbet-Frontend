import {
  ZodArray,
  ZodDefault,
  ZodObject,
  ZodOptional,
  ZodTuple,
  ZodTypeAny,
  ZodUnion
} from 'zod';

/**
 * Recursively asserts that a schema has been properly wrapped.
 *
 * @param schema The Zod schema to check.
 * @param path The current path (for error reporting).
 * @param requireWrapper When true, the schema must be wrapped with `.default()` or `.optional()`.
 */
export function assertDefaults(
  schema: ZodTypeAny,
  path: string = '',
  requireWrapper: boolean = false
): null {
  // If this property must have a wrapper but doesn't, throw an error.
  if (
    requireWrapper &&
    !(schema instanceof ZodDefault || schema instanceof ZodOptional)
  ) {
    throw new Error(`Missing default value for type at "${path}"`);
  }

  // If the schema is wrapped with .default() or .optional(), unwrap it and continue.
  if (schema instanceof ZodDefault || schema instanceof ZodOptional) {
    // eslint-disable-next-line no-underscore-dangle
    return assertDefaults(schema._def.innerType, path, false);
  }

  // If the schema is an object, check each property.
  if (schema instanceof ZodObject) {
    const { shape } = schema;
    // eslint-disable-next-line guard-for-in,no-restricted-syntax
    for (const key in shape) {
      const field = shape[key];
      const currentPath = path ? `${path}.${key}` : key;
      // Every property in an object must be wrapped.
      assertDefaults(field, currentPath, true);
    }
    return null;
  }

  // For arrays, only require a wrapper for the inner type if it is an object.
  if (schema instanceof ZodArray) {
    // eslint-disable-next-line no-underscore-dangle
    if (schema._def.type instanceof ZodObject) {
      // eslint-disable-next-line no-underscore-dangle
      assertDefaults(schema._def.type, `${path}`, true);
    } else {
      // eslint-disable-next-line no-underscore-dangle
      assertDefaults(schema._def.type, `${path}`, false);
    }
    return null;
  }

  // For tuples, check each item in the tuple and require a wrapper.
  if (schema instanceof ZodTuple) {
    // eslint-disable-next-line no-underscore-dangle
    schema._def.items.forEach((item: ZodTuple, index: number) => {
      assertDefaults(item, `${path}[${index}]`, true);
    });
    return null;
  }

  // For unions, determine for each option if a wrapper is required.
  if (schema instanceof ZodUnion) {
    // eslint-disable-next-line no-underscore-dangle
    schema._def.options.forEach((option: ZodTypeAny, index: number) => {
      // For union options, only require a wrapper if the option is an object
      // or an array of objects.
      let optionRequireWrapper = false;
      if (option instanceof ZodObject) {
        optionRequireWrapper = true;
      } else if (option instanceof ZodArray) {
        // eslint-disable-next-line no-underscore-dangle
        if (option._def.type instanceof ZodObject) {
          optionRequireWrapper = true;
        }
      }
      assertDefaults(
        option,
        `${path} (union option ${index})`,
        optionRequireWrapper
      );
    });
    return null;
  }

  // For primitive types (string, number, boolean, etc.), nothing more to check.
  return null;
}
