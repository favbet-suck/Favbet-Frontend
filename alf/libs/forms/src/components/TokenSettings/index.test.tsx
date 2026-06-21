import { fireEvent, render } from '@testing-library/react';
import TokenSettings from './index';

jest.mock('@namespace/icons2', () => ({
  Icon: ({ ...props }) =>
    global.mockComponent('Icon')({ ...props, 'data-testid': 'btn' })
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('./useLinkedField', () => ({
  useLinkedField: jest.fn()
}));

describe('forms/src/components/TokenSettings', () => {
  it('should renders correctly with initial inactive state', () => {
    const { container } = render(<TokenSettings setIsOpen={() => {}} />);
    expect(container).toMatchSnapshot();
  });

  it('should toggles isActive state on settings icon click and shows action icons', () => {
    const actions = [{ actionType: 'edit' }, { actionType: 'delete' }];
    const { container } = render(<TokenSettings actions={actions} />);

    const settingsBtn = container.querySelector(
      '[name="icons/general/state/settings"]'
    ) as HTMLButtonElement;

    fireEvent.click(settingsBtn);
    const editBtn = container.querySelector(
      '[name="icons/general/action/edit"]'
    );
    const deleteBtn = container.querySelector(
      '[name="icons/general/action/delete"]'
    );
    expect(editBtn).toBeInTheDocument();
    expect(deleteBtn).toBeInTheDocument();
  });

  it('should calls provided callback when action icon is clicked', () => {
    const editCallback = jest.fn();
    const deleteCallback = jest.fn();
    const actions = [
      { actionType: 'edit', cb: editCallback },
      { actionType: 'delete', cb: deleteCallback }
    ];
    const { container } = render(<TokenSettings actions={actions} />);
    const settingsBtn = container.querySelector(
      '[name="icons/general/state/settings"]'
    ) as HTMLButtonElement;

    fireEvent.click(settingsBtn);
    const editBtn = container.querySelector(
      '[name="icons/general/action/edit"]'
    ) as HTMLButtonElement;
    const deleteBtn = container.querySelector(
      '[name="icons/general/action/delete"]'
    ) as HTMLButtonElement;
    fireEvent.click(editBtn);
    fireEvent.click(deleteBtn);

    expect(editCallback).toHaveBeenCalledTimes(1);
    expect(deleteCallback).toHaveBeenCalledTimes(1);
  });
});
