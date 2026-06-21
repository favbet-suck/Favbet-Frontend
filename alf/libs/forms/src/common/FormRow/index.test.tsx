import { render, screen } from '@testing-library/react';
import FormRow from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ ...props }) => global.mockComponent('Box')(props),
  Label: ({ ...props }) => global.mockComponent('Label')(props)
}));

describe('forms/src/common/FormRow', () => {
  it('should not render label block', async () => {
    const label = 'label';
    render(
      <FormRow name="" type="">
        test
      </FormRow>
    );
    const labelNode = await screen.queryAllByText(label);
    expect(labelNode.length).toEqual(0);
  });

  it('should render label block', async () => {
    const label = 'label';
    render(
      <FormRow label={label} name="" type="">
        test
      </FormRow>
    );
    const labelNode = await screen.queryAllByText(label);
    expect(labelNode.length).toEqual(1);
  });
});
