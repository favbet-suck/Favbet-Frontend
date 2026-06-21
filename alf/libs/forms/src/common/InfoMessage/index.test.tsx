import { render, screen } from '@testing-library/react';
import InfoMessage from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  InfoMessage: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  )
}));

describe('forms/src/common/InfoMessage', () => {
  it('should render AText with label', async () => {
    const label = 'label';
    render(<InfoMessage label={label} />);
    const labelNode = await screen.queryAllByText(label);
    expect(labelNode.length).toEqual(1);
  });

  it('should render AText with defaulf props label', async () => {
    const label = 'label';
    render(<InfoMessage />);
    const labelNode = await screen.queryAllByText(label);
    expect(labelNode.length).toEqual(0);
  });
});
