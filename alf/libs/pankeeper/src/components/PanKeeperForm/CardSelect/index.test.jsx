import { render } from '@testing-library/react';
import CardSelect from './index';

jest.mock('@alf/uikit', () => ({
  AText: (props) => global.mockComponent('AText')(props),
  Box: (props) => global.mockComponent('Box')(props)
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props) => global.mockComponent('Icon')(props)
}));

jest.mock('@alf/validators', () => ({
  docRequestedValidator: () => ({})
}));

jest.mock('@namespace/forms', () => ({
  SelectField: (props) => global.mockComponent('SelectField')(props),
  FormBuilder: ({ children, ...props }) => <div {...props}>{children}</div>
}));

describe('@pankeeper/src/components/PanKeeperForm/CardSelect', () => {
  it('CardSelect render', () => {
    const { container } = render(<CardSelect cardsList={[]} />);
    expect(container).toMatchSnapshot();
  });
});
