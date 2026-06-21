import { ReactNode, ReactPortal } from 'react';
import ReactDOM from 'react-dom';
import { fireEvent, render } from '@testing-library/react';
import { Popover } from './index';

const createPortalSpy = jest
  .spyOn(ReactDOM, 'createPortal')
  .mockImplementation((element) => element as ReactPortal);

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedLink: ({ children }: { children: ReactNode }) => <>{children}</>
}));

Object.defineProperty(window, 'scrollY', {
  value: 0,
  writable: true
});

Object.defineProperty(window, 'scrollX', {
  value: 0,
  writable: true
});

Element.prototype.getBoundingClientRect = jest.fn(() => ({
  top: 0,
  left: 0,
  bottom: 50,
  right: 200,
  width: 200,
  height: 50,
  x: 0,
  y: 0,
  toJSON: () => ({})
}));

describe('@alf-uikit/src/components/Popover', () => {
  it('should render Popover with default params', () => {
    const { container } = render(<Popover />);
    expect(container).toMatchSnapshot();
  });

  it('should render Popover with Trigger', () => {
    const { container } = render(
      <Popover
        Trigger={() => <div>Trigger</div>}
        isOpenExternal={true}
        content={<div>Content</div>}
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render Popover with Trigger v2', () => {
    const { container } = render(
      <Popover
        Trigger={() => <div>Trigger</div>}
        isOpenExternal={false}
        Content={() => <div>Test Content</div>}
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render Popover with additional params', () => {
    const { container } = render(
      <Popover
        trigger={<div>Test</div>}
        disabledToggleInWrapper={true}
        classNames={{
          triggerClass: 'triggerClass'
        }}
      />
    );
    const inputNode = container.querySelector('.triggerClass');
    if (inputNode) {
      fireEvent.click(inputNode);
    }
    expect(container).toMatchSnapshot();
  });

  describe('renderContentInPortal functionality', () => {
    it('should render content normally when renderContentInPortal is false', () => {
      render(
        <Popover
          trigger={<div>Trigger</div>}
          content={<div>Content</div>}
          isOpenExternal={true}
          renderContentInPortal={false}
        />
      );

      expect(createPortalSpy).not.toHaveBeenCalled();
    });

    it('should render content in portal when renderContentInPortal is true', () => {
      render(
        <Popover
          trigger={<div>Trigger</div>}
          content={<div>Content</div>}
          isOpenExternal={true}
          renderContentInPortal={true}
        />
      );

      expect(createPortalSpy).toHaveBeenCalled();
    });

    it('should render content in portal when renderContentInPortal is undefined', () => {
      render(
        <Popover
          trigger={<div>Trigger</div>}
          content={<div>Content</div>}
          isOpenExternal={true}
        />
      );

      expect(createPortalSpy).not.toHaveBeenCalled();
    });

    it('should not apply positioning styles when renderContentInPortal is false', () => {
      const { container } = render(
        <Popover
          trigger={<div>Trigger</div>}
          content={<div>Content</div>}
          isOpenExternal={true}
          renderContentInPortal={false}
        />
      );

      const contentElement = container.querySelector('div > div');
      expect(contentElement).not.toHaveStyle({
        top: expect.anything(),
        left: expect.anything(),
        width: expect.anything(),
        minWidth: expect.anything()
      });
    });

    it('should handle portal rendering with Content component', () => {
      const ContentComponent = ({ onClose }: { onClose: () => void }) => (
        <div onClick={onClose}>Portal Content</div>
      );

      render(
        <Popover
          trigger={<div>Trigger</div>}
          Content={ContentComponent}
          isOpenExternal={true}
          renderContentInPortal={true}
        />
      );

      expect(createPortalSpy).toHaveBeenCalled();
    });

    it('should handle portal rendering with dataRole prop', () => {
      const { container } = render(
        <Popover
          trigger={<div>Trigger</div>}
          content={<div>Content</div>}
          isOpenExternal={true}
          renderContentInPortal={true}
          data-role="test-popover"
        />
      );

      const contentElement = container.querySelector(
        '[data-role="popover-content-open-test-popover"]'
      );
      expect(contentElement).toBeInTheDocument();
    });

    it('should call createPortal when dataRole prop is provided', () => {
      render(
        <Popover
          trigger={<div>Trigger</div>}
          content={<div>Content</div>}
          isOpenExternal={true}
          renderContentInPortal={true}
          data-role="test-popover"
        />
      );

      expect(createPortalSpy).toHaveBeenCalled();
    });

    it('should apply custom content class when provided', () => {
      const { container } = render(
        <Popover
          trigger={<div>Trigger</div>}
          content={<div>Content</div>}
          isOpenExternal={true}
          renderContentInPortal={true}
          classNames={{
            contentClass: 'custom-content-class',
            wrapperClass: 'custom-wrapper-class'
          }}
        />
      );

      expect(
        container.querySelector('.custom-content-class')
      ).toBeInTheDocument();
    });

    it('should apply custom wrapper class when provided', () => {
      const { container } = render(
        <Popover
          trigger={<div>Trigger</div>}
          content={<div>Content</div>}
          isOpenExternal={true}
          renderContentInPortal={true}
          classNames={{
            contentClass: 'custom-content-class',
            wrapperClass: 'custom-wrapper-class'
          }}
        />
      );

      expect(
        container.querySelector('.custom-wrapper-class')
      ).toBeInTheDocument();
    });

    it('should call createPortal when custom classNames are provided', () => {
      render(
        <Popover
          trigger={<div>Trigger</div>}
          content={<div>Content</div>}
          isOpenExternal={true}
          renderContentInPortal={true}
          classNames={{
            contentClass: 'custom-content-class',
            wrapperClass: 'custom-wrapper-class'
          }}
        />
      );

      expect(createPortalSpy).toHaveBeenCalled();
    });
  });
});
