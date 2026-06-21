const testingLibrary = require('@testing-library/react');

const renderHookWithProps = ({ providers = [], getHook }) => {
  const wrapper = ({ children }) =>
    providers.reduce((memo, provider) => {
      const isProviderObject = typeof provider === 'object';
      const Provider = isProviderObject ? provider.providerComponent : provider;
      const value = isProviderObject ? provider.value : undefined;

      return <Provider value={value}>{memo}</Provider>;
    }, children);

  return testingLibrary.renderHook(getHook, { wrapper });
};

global.renderHookWithProps = renderHookWithProps;
