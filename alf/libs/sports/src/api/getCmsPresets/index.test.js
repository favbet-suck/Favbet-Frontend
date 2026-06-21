import { formatAsUriParameters, getResourceFromCms } from '@namespace/helpers';
import { getCmsPresets } from './index';

const data = { presets: ['test', 'test2'] };

jest.mock('@namespace/helpers', () => ({
  getResourceFromCms: jest.fn().mockImplementation(() => Promise.resolve()),
  formatAsUriParameters: jest.fn().mockImplementation(() => Promise.resolve())
}));

describe('sports/api', () => {
  it('getCmsPresets', async () => {
    await getCmsPresets(data);
    expect(getResourceFromCms).toHaveBeenCalled();
    expect(formatAsUriParameters).toHaveBeenCalled();
  });
});
