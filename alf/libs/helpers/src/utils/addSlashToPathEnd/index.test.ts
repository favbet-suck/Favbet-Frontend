import addSlashToPathEnd from './index';

describe('results/utils', () => {
  const path = '/ru/sports/event/tennis';
  it('path not have slash, add slash, check result typeof', () => {
    expect(addSlashToPathEnd(path)).toBe('/ru/sports/event/tennis/');
    expect(typeof addSlashToPathEnd(path)).toBe('string');
  });
});
