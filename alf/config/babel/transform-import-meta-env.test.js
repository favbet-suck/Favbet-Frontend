import { transform } from '@babel/core';
import plugin from './transform-import-meta-env.cjs';

const testPlugin = (code, options) => {
  const result = transform(code, {
    plugins: [[plugin, options]],
    configFile: false
  });

  return result.code;
};

describe('transform-import-meta-env plugin', () => {
  it('should handle environment variable access', () => {
    const result = testPlugin(`
      const apiUrl = import.meta.env.API_URL;
    `);

    expect(result).toContain('process.env.API_URL');
  });

  it('should handle import.meta.env in expressions', () => {
    const result = testPlugin(`
      const url = import.meta.env.BASE_URL + '/api';
    `);

    expect(result).toContain('process.env.BASE_URL');
  });

  it('should handle import.meta.env in template literals', () => {
    const result = testPlugin(`
      const message = \`API URL: \${import.meta.env.API_URL}\`;
    `);

    expect(result).toContain('process.env.API_URL');
  });

  it('should handle import.meta.env in conditional statements', () => {
    const result = testPlugin(`
      if (import.meta.env.PROD) {
        console.log('Production mode');
      }
    `);

    expect(result).toContain('process.env.PROD');
  });

  it('should handle import.meta.env in object destructuring', () => {
    const result = testPlugin(`
      const { VITE_API_URL, VITE_API_KEY } = import.meta.env;
    `);

    expect(result).toContain('process.env');
  });

  it('should handle import.meta.env in function parameters', () => {
    const result = testPlugin(`
      function configure(env = import.meta.env.NODE_ENV) {
        return env;
      }
    `);

    expect(result).toContain('process.env.NODE_ENV');
  });

  it('should handle import.meta.env in arrow functions', () => {
    const result = testPlugin(`
      const getMode = () => import.meta.env.MODE;
    `);

    expect(result).toContain('process.env.MODE');
  });

  it('should handle import.meta.env in object properties', () => {
    const result = testPlugin(`
      const config = {
        apiUrl: import.meta.env.API_URL,
      };
    `);

    expect(result).toContain('process.env.API_URL');
  });

  it('should handle import.meta.env in array elements', () => {
    const result = testPlugin(`
      const envVars = [import.meta.env.VAR1, import.meta.env.VAR2];
    `);

    expect(result).toContain('process.env.VAR1');
    expect(result).toContain('process.env.VAR2');
  });

  it('should handle nested member expressions', () => {
    const result = testPlugin(`
      const isDev = import.meta.env.DEV === true;
    `);

    expect(result).toContain('process.env.DEV');
  });

  it('should handle import.meta.env in logical expressions', () => {
    const result = testPlugin(`
      const url = import.meta.env.API_URL || 'http://localhost';
    `);

    expect(result).toContain('process.env.API_URL');
  });

  it('should handle import.meta.env in ternary operators', () => {
    const result = testPlugin(`
      const url = import.meta.env.PROD ? 'https://api.com' : 'http://localhost';
    `);

    expect(result).toContain('process.env.PROD');
  });

  it('should not transform other import.meta properties', () => {
    const result = testPlugin(`
      const url = import.meta.url;
    `);

    expect(result).toContain('import.meta.url');
    expect(result).not.toContain('process.env');
  });
});
