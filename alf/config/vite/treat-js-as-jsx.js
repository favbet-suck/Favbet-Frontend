import { transformWithEsbuild } from 'vite';

export const treatJsFilesAsJsxPlugin = () => ({
  name: 'treat-js-files-as-jsx',
  async transform(code, id) {
    if (!id.match(/\/.*\.js$/)) {
      return null;
    }

    return transformWithEsbuild(code, id, {
      loader: 'jsx',
      jsx: 'automatic'
    });
  }
});
