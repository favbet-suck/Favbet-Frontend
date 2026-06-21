const postcss = require('postcss');

function normalize(p) {
  return String(p || '').replace(/\\/g, '/');
}

function detectLayer(fromPath) {
  const p = normalize(fromPath);

  // everything inside /packages/ is considered "partner" layer,
  // even if it lives under internal libs like /packages/*/libs/uikit/
  if (p.includes('/packages/')) {
    return 'partner';
  }

  // global libs at the repo root
  if (p.includes('/libs/uikit/')) {
    return 'uikit';
  }
  if (p.includes('/libs/')) {
    return 'libs';
  }

  return null;
}

module.exports = postcss.plugin('wrap-libs-into-layers', () => {
  return (root, result) => {
    const from = result?.opts?.from || '';

    const layerName = detectLayer(from);
    if (!layerName) {
      return;
    }

    if (root.nodes?.some((n) => n.type === 'atrule' && n.name === 'layer')) {
      return;
    }

    const layer = postcss.atRule({ name: 'layer', params: layerName });

    layer.append(root.nodes);
    root.removeAll();
    root.append(layer);
  };
});
