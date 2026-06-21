/* eslint-disable import/no-dynamic-require */
const fs = require('fs');
const fse = require('fs-extra');
const path = require('path');

const ABBREVIATIONS = require(path.resolve('./docs/abbreviations.json'));

const sidebarDefault = fs.readFileSync('./docs/sidebar-static.md', 'utf-8');
const sidebar = [sidebarDefault];

// Capitalize first letter + respect abbreviations from predefined file
const getSideBarItemTitle = (pkgName) => {
  if (ABBREVIATIONS.includes(pkgName.toUpperCase())) {
    return pkgName.toUpperCase();
  }

  return pkgName[0].toUpperCase() + pkgName.slice(1);
};

// Generate sidebar header+separator for Libs/Packages with horizontal line
const getSideBarSeparator = (name) =>
  `
<br />

* **${name}**

`;

// copy README files and generate sidebar items
const getFiles = (libRootName) => {
  if (!fs.existsSync(libRootName)) {
    return;
  }

  const libRootContents = fs.readdirSync(libRootName);
  const sidebarItems = libRootContents.flatMap((libName) => {
    const readmePath = path.resolve(libRootName, libName, 'README.md');

    if (!fs.existsSync(readmePath)) {
      return [];
    }

    fs.copyFile(
      readmePath,
      path.resolve(`docs/generated/${libName}.md`),
      (err) => {
        if (err) {
          throw err;
        }
      }
    );

    return `* [${getSideBarItemTitle(libName)}](/generated/${libName}.md)`;
  });

  if (sidebarItems.length > 0) {
    sidebar.push(getSideBarSeparator(libRootName));
    sidebar.push(sidebarItems);
  }
};

// clear and ensure target dir before processing
fse.emptydirSync('docs/generated');

// copy README files from libs
getFiles('libs');

// copy README files from packages
getFiles('packages');

// copy alf README to docs
fs.copyFile('README.md', 'docs/main.md', (err) => {
  if (err) {
    throw err;
  }
});

// create sidebar
const sidebarStr = sidebar.flat().join('\n\n');
fs.writeFileSync('docs/_sidebar.md', `${sidebarStr}\n`, 'utf-8');
