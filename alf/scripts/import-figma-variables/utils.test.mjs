import dedent from 'dedent';
import { mergeCSSVariables } from './utils.mjs';

describe('mergeCSSVariables', () => {
  describe('positive', () => {
    it('should merge CSS variables from source into target', () => {
      const source = dedent`
        :root {
          --color-primary: #ff0000;
          --color-secondary: #00ff00;
          --font-family: Arial;
        }
      `;
      const target = dedent`
        :root {
          --color-primary: #000000;
          --spacing-m: 16px;
        }
      `;
      const expected = dedent`
        :root {
          --color-primary: #ff0000;
          --spacing-m: 16px;
  
          --color-secondary: #00ff00;
          --font-family: Arial;
        }
      `;
      const result = mergeCSSVariables(source, target);

      expect(result).toBe(expected);
    });

    it('should preserve variables order from target', () => {
      const source = dedent`
        :root {
          --color-secondary: #00ff00;
          --color-primary: #FF0000;
        }
      `;
      const target = dedent`
        :root {
          --color-primary: #000000;
          --color-secondary: #ffffff;
        }
      `;
      const expected = dedent`
        :root {
          --color-primary: #ff0000;
          --color-secondary: #00ff00;
        }
      `;
      const result = mergeCSSVariables(source, target);

      expect(result).toBe(expected);
    });

    it('should lowercase hex color values from source', () => {
      const source = dedent`
        :root {
          --color-primary: #FF0000;
        }
      `;
      const target = dedent`
        :root {
          --color-primary: #000000;
        }
      `;
      const result = mergeCSSVariables(source, target);

      expect(result).toContain('--color-primary: #ff0000');
    });

    it('should not modify target values not present in source', () => {
      const source = dedent`
        :root {
          --color-secondary: #00ff00;
        }
      `;
      const target = dedent`
        :root {
          --color-primary: #ABCDEF;
        }
      `;
      const result = mergeCSSVariables(source, target);

      expect(result).toContain('--color-primary: #ABCDEF');
    });

    it('should contain new values from source at the end of the target list', () => {
      const source = dedent`
        :root {
          --color-primary: #ff0000;
          --font-family: arial;
        }
      `;
      const target = dedent`
        :root {
          --spacing-m: 16px;
        }
      `;
      const expected = dedent`
        :root {
          --spacing-m: 16px;
  
          --color-primary: #ff0000;
          --font-family: arial;
        }
      `;
      const result = mergeCSSVariables(source, target);

      expect(result).toBe(expected);
    });

    it('should contain new values from source before last bracket', () => {
      const source = dedent`
        :root {
          --color-primary: #ff0000;
        }
      `;
      const target = dedent`
        :root {
          --spacing-m: 16px;
        }
      `;
      const expected = dedent`
        :root {
          --spacing-m: 16px;
  
          --color-primary: #ff0000;
        }
      `;
      const result = mergeCSSVariables(source, target);

      expect(result).toBe(expected);
    });
  });

  describe('negative', () => {
    it('should handle empty source file', () => {
      const source = '';
      const target = ':root { --spacing-m: 16px; }';

      const result = mergeCSSVariables(source, target);

      expect(result).toBe(target);
    });

    it('should throw on empty target file', () => {
      const source = ':root { --color-primary: #ff0000; }';
      const target = '';

      expect(() => mergeCSSVariables(source, target)).toThrow(
        'No closing bracket found - file probably broken'
      );
    });

    it('should handle malformed CSS source', () => {
      const source = 'invalid css content';
      const target = '.favbet { color: red; }';
      const result = mergeCSSVariables(source, target);

      expect(result).toBe(target);
    });

    it('should check that target content has closing bracket', () => {
      const source = ':root { --color-primary: #ff0000; }';
      const target = 'malformed css content';

      expect(() => mergeCSSVariables(source, target)).toThrow(
        'No closing bracket found - file probably broken'
      );
    });
  });
});
