import { render } from '@testing-library/react';
import { useReferenceStore } from '../../../../common';
import RegPhoneField from './index';

jest.mock('@namespace/common', () => ({
  useReferenceStore: jest.fn()
}));
const mockUseReferenceStore = useReferenceStore as unknown as jest.Mock;

jest.mock('../../common/PhoneField', () => ({
  __esModule: true,
  default: ({ ...props }) => <input {...props} />
}));

describe('forms/src/components/RegPhoneField', () => {
  beforeEach(() => {
    mockUseReferenceStore.mockImplementation((key: string) => {
      const data: Record<string, unknown> = {
        phoneCodes: []
      };
      return data[key] ?? [];
    });
  });

  it('should render correctly', () => {
    const { container } = render(
      <RegPhoneField formProps={{ phoneCodes: [] }} infoMessage="" />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render without phone codes', () => {
    mockUseReferenceStore.mockImplementation(() => []);
    const { container } = render(
      <RegPhoneField formProps={{ phoneCodes: [] }} infoMessage="" />
    );
    expect(container).toMatchSnapshot();
  });
});
