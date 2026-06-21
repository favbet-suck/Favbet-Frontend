import { removeSlashFromTheEnd } from './index';

describe('removeSlashFromTheEnd', () => {
  it('keeps the root path intact', () => {
    expect(removeSlashFromTheEnd('/')).toBe('/');
  });

  it('removes all trailing slashes from a non-root path', () => {
    expect(removeSlashFromTheEnd('/sports/live///')).toBe('/sports/live');
  });
});
