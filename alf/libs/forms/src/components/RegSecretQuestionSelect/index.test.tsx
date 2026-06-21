import { render } from '@testing-library/react';
import { useReferenceStore } from '@namespace/common/src/store/reference';
import RegSecretQuestionSelect from './index';

jest.mock('@namespace/common/src/store/reference', () => ({
  useReferenceStore: jest.fn()
}));

jest.mock('../../common/SelectField', () => ({
  __esModule: true,
  default: ({
    options = [],
    ...props
  }: {
    options?: {
      name: string;
      value: string | number;
    }[];
  }) => (
    <select {...props} data-testid="select">
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.name}
        </option>
      ))}
    </select>
  )
}));

const mockUseReferenceStore = useReferenceStore as unknown as jest.Mock;
describe('RegSecretQuestionSelect', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render with secret questions', () => {
    mockUseReferenceStore.mockReturnValue({
      name: 'Your Name?',
      surname: 'Your Surname?',
      petName: 'Your Pet?'
    });

    const { container, getByTestId } = render(
      <RegSecretQuestionSelect name="" />
    );
    expect(getByTestId('select').children).toHaveLength(3);
    expect(container).toMatchSnapshot();
  });

  it('should render with empty options when secretQuestions is empty', () => {
    mockUseReferenceStore.mockReturnValue({});

    const { container, getByTestId } = render(
      <RegSecretQuestionSelect name="" />
    );
    expect(getByTestId('select').children).toHaveLength(0);
    expect(container).toMatchSnapshot();
  });
});
