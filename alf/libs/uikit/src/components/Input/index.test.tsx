import { ChangeEvent } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { Input } from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

type IMaskInputProps = {
  mask?: string;
  onAccept?: (
    value: string,
    maskRef: { unmaskedValue: string },
    e: ChangeEvent<HTMLInputElement>
  ) => void;
  unmask?: boolean;
  lazy?: boolean;
  placeholderChar?: string;
  overwrite?: boolean;
  [key: string]: unknown;
};

jest.mock('react-imask', () => ({
  IMaskInput: jest.fn((props: IMaskInputProps) => {
    return (
      <input
        {...props}
        onChange={(e) => {
          if (props.onAccept) {
            props.onAccept(
              e.target.value,
              { unmaskedValue: e.target.value.replace(/\D/g, '') },
              e
            );
          }
        }}
      />
    );
  })
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => {
    return [
      {},
      {
        elementsConfig: {}
      }
    ];
  }),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/Input', () => {
  it('should render Input with default params', () => {
    const { container } = render(<Input />);
    expect(container).toMatchSnapshot();
  });

  it('should render Input with additional params', () => {
    const { container } = render(
      <Input type="password" clearable={true} value="test" mask="test" />
    );
    expect(container).toMatchSnapshot();
  });

  describe('onChange behavior with valid value', () => {
    const mockOnChange = jest.fn();

    beforeEach(() => {
      mockOnChange.mockClear();
    });

    it('calls validator with valid value', () => {
      const mockValidator = jest.fn().mockReturnValue(true);

      render(
        <Input value="" validator={mockValidator} onChange={mockOnChange} />
      );

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: 'test' } });

      expect(mockValidator).toHaveBeenCalledWith('test');
    });

    it('calls onChange with valid value', () => {
      const mockValidator = jest.fn().mockReturnValue(true);

      render(
        <Input value="" validator={mockValidator} onChange={mockOnChange} />
      );

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: 'test' } });

      expect(mockOnChange).toHaveBeenCalled();
    });
  });

  describe('onChange behavior with invalid value', () => {
    const mockOnChange = jest.fn();
    const mockValidator = jest.fn().mockReturnValue(false);

    beforeEach(() => {
      mockOnChange.mockClear();
      mockOnChange.mockClear();

      render(
        <Input value="" validator={mockValidator} onChange={mockOnChange} />
      );

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: 'invalid' } });
    });

    it('calls validator with invalid value', () => {
      expect(mockValidator).toHaveBeenCalledWith('invalid');
    });

    it('do not calls onChange with invalid value', () => {
      expect(mockOnChange).not.toHaveBeenCalled();
    });
  });

  it('calls onChange if no validator is passed', () => {
    const mockOnChange = jest.fn();

    render(<Input value="" onChange={mockOnChange} />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'test' } });

    expect(mockOnChange).toHaveBeenCalled();
  });

  describe('handleAccept behavior with masked input', () => {
    it('should call onChange when mask is provided and maskChar is not empty', () => {
      const mockOnChange = jest.fn();

      render(
        <Input
          value=""
          mask="+380 (00) 000-00-00"
          maskChar="_"
          onChange={mockOnChange}
        />
      );

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: '+380 (12) 345-67-89' } });

      expect(mockOnChange).toHaveBeenCalled();
    });

    it('should call onChange when mask is provided and maskChar is empty', () => {
      const mockOnChange = jest.fn();

      render(
        <Input
          value=""
          mask="+380 (00) 000-00-00"
          maskChar=""
          onChange={mockOnChange}
        />
      );

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: '+380 (12) 345-67-89' } });

      expect(mockOnChange).toHaveBeenCalled();
    });

    it('should call validator for masked input', () => {
      const mockValidator = jest.fn().mockReturnValue(true);
      const mockOnChange = jest.fn();

      render(
        <Input
          value=""
          mask="+380 (00) 000-00-00"
          maskChar="_"
          validator={mockValidator}
          onChange={mockOnChange}
        />
      );

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: '+380 (12) 345-67-89' } });

      expect(mockValidator).toHaveBeenCalledWith('+380 (12) 345-67-89');
    });

    it('should call onChange when validator returns true for masked input', () => {
      const mockValidator = jest.fn().mockReturnValue(true);
      const mockOnChange = jest.fn();

      render(
        <Input
          value=""
          mask="+380 (00) 000-00-00"
          maskChar="_"
          validator={mockValidator}
          onChange={mockOnChange}
        />
      );

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: '+380 (12) 345-67-89' } });

      expect(mockOnChange).toHaveBeenCalled();
    });

    it('should call validator when validation fails for masked input', () => {
      const mockValidator = jest.fn().mockReturnValue(false);
      const mockOnChange = jest.fn();

      render(
        <Input
          value=""
          mask="+380 (00) 000-00-00"
          maskChar="_"
          validator={mockValidator}
          onChange={mockOnChange}
        />
      );

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: '+380 (12) 345-67-89' } });

      expect(mockValidator).toHaveBeenCalledWith('+380 (12) 345-67-89');
    });

    it('should not call onChange when validator returns false for masked input', () => {
      const mockValidator = jest.fn().mockReturnValue(false);
      const mockOnChange = jest.fn();

      render(
        <Input
          value=""
          mask="+380 (00) 000-00-00"
          maskChar="_"
          validator={mockValidator}
          onChange={mockOnChange}
        />
      );

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: '+380 (12) 345-67-89' } });

      expect(mockOnChange).not.toHaveBeenCalled();
    });
  });
});
