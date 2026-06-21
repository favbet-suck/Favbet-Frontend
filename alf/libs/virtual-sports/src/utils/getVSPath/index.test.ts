import getVSPath from './index';

const mockLink = '/virtual-sports/sport/local';
const mockProvider = 'vermantia';
const mockLinkWithProvider = `${mockLink}/${mockProvider}`;

describe('@virtual-sports/utils/getVSPath', () => {
  it('getVSPath should return link with provider', () => {
    const result = getVSPath(mockLinkWithProvider);
    expect(result).toEqual(mockLinkWithProvider);
  });

  it('getVSPath should return link without provider if withProvider flag defined false', () => {
    const result = getVSPath(mockLinkWithProvider, false);
    expect(result).toEqual(mockLink);
  });
});
