const buildChildren = (childComponent, isInput = false) => {
  if (Array.isArray(childComponent)) {
    return childComponent.map((children) => buildChildren(children));
  }
  if (typeof childComponent === 'object') {
    const componentNameParts = childComponent?.type?.toString().split(' ');
    const componentName = (
      componentNameParts?.[1] ||
      componentNameParts?.[0] ||
      ''
    ).split('(')[0];
    const MockedComponent = ({ children, ...props }) => {
      if (componentName === 'Controller') {
        const mixedProps = { ...props, ...props?.render?.props };
        mixedProps.className =
          props?.render?.props?.className || props?.className || 'controller';
        if (typeof mixedProps.onClean === 'function') {
          mixedProps.onClick = mixedProps.onClean;
        }
        return <input {...mixedProps} />;
      }

      return (
        <>
          {isInput && <input {...props} />}
          {!isInput && <div {...props}>{children}</div>}
        </>
      );
    };
    return (
      <MockedComponent
        originalComponent={componentName}
        {...(childComponent?.props || {})}
      >
        {buildChildren(
          childComponent?.props?.render || childComponent?.render,
          true
        )}
        {buildChildren(
          childComponent?.props?.children || childComponent?.children
        )}
      </MockedComponent>
    );
  }
  return childComponent;
};

const mockComponent = (componentName) => (props) => (
  <mocked originalComponent={componentName} {...props}>
    {buildChildren(props?.render, true)}
    {buildChildren(props?.children)}
  </mocked>
);

global.mockComponent = mockComponent;
