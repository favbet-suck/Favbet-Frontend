#!/usr/bin/env node

import { access, readdir, readFile, rename } from 'fs/promises';
import { dirname, extname, join, relative, resolve } from 'path';
import { fileURLToPath } from 'url';

const TEST_JS_SUFFIXES = /\.(test|spec)\.js$/;

function getMatchingJsxPath(jsFilePath) {
  const base = jsFilePath.replace(/\.(test|spec)\.js$/, '');
  return `${base}.jsx`;
}

/* eslint-disable no-underscore-dangle */
const __filename = fileURLToPath(import.meta.url);
const [arg] = process.argv.slice(2);
if (arg === '-h') {
  console.log('rename .js to .jsx');
  process.exit();
}
/* eslint-disable no-underscore-dangle */
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');
const rootDir = process.argv[2] ? resolve(process.argv[2]) : process.cwd();

function containsJSX(content) {
  const withoutComments = content
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '')
    .replace(/`[\s\S]*?`/g, '')
    .replace(/'[^']*'/g, '')
    .replace(/"[^"]*"/g, '');

  const jsxComponentPattern = /<[A-Z][a-zA-Z0-9]*(\s|>|\/)/;
  const jsxClosingPattern = /<\/[A-Z][a-zA-Z0-9]*>/;

  const jsxHtmlTagPattern =
    /<(div|span|button|input|form|select|option|textarea|label|a|img|svg|path|circle|rect|g|ul|ol|li|table|thead|tbody|tr|td|th|header|footer|main|section|article|nav|aside|h1|h2|h3|h4|h5|h6|p|br|hr|meta|link|script|style)(\s|>|\/)/i;

  const jsxSelfClosingPattern = /<[A-Z][a-zA-Z0-9]*\s*\/>/;

  const hasJSX =
    jsxComponentPattern.test(withoutComments) ||
    jsxClosingPattern.test(withoutComments) ||
    jsxHtmlTagPattern.test(withoutComments) ||
    jsxSelfClosingPattern.test(withoutComments);

  if (hasJSX) {
    const hasReturnJSX = /return\s*\(?\s*</.test(withoutComments);
    const hasTopLevelJSX = /^\s*</m.test(withoutComments);

    if (hasReturnJSX || hasTopLevelJSX) {
      return true;
    }
  }

  return false;
}

async function processFile(entry, dir, filesToRename) {
  const fullPath = join(dir, entry.name);

  if (entry.isDirectory()) {
    if (
      !['node_modules', 'dist', '.git', '.vscode', 'dist-mobile'].includes(
        entry.name
      )
    ) {
      return processDirectory(fullPath, filesToRename);
    }
    return filesToRename;
  }

  if (entry.isFile() && extname(entry.name) === '.js') {
    try {
      const isTestFile = TEST_JS_SUFFIXES.test(entry.name);
      let shouldRename = false;

      if (isTestFile) {
        const matchingJsxPath = getMatchingJsxPath(fullPath);
        try {
          await access(matchingJsxPath);
          shouldRename = true;
        } catch {
          // no matching .jsx in same dir, fall through to content check
        }
      }

      if (!shouldRename) {
        const content = await readFile(fullPath, 'utf-8');
        shouldRename = containsJSX(content);
      }

      if (shouldRename) {
        filesToRename.push({
          oldPath: fullPath,
          newPath: fullPath.replace(/\.js$/, '.jsx'),
          relativePath: relative(projectRoot, fullPath)
        });
      }
    } catch (error) {
      console.error(`Error reading ${fullPath}:`, error.message);
    }
  }

  return filesToRename;
}

async function processDirectory(dir, filesToRename = []) {
  const entries = await readdir(dir, { withFileTypes: true });

  await Promise.all(
    entries.map((entry) => processFile(entry, dir, filesToRename))
  );

  return filesToRename;
}

async function main() {
  console.log('🔍 Scanning for .js files with JSX...\n');

  const filesToRename = await processDirectory(rootDir);

  if (filesToRename.length === 0) {
    console.log('✅ No files to rename.');

    return;
  }

  console.log(`📋 Found ${filesToRename.length} files to rename:\n`);

  filesToRename.forEach(({ relativePath }) => {
    console.log(`  - ${relativePath}`);
  });

  console.log(
    `\n⚠️  This will rename ${filesToRename.length} files from .js to .jsx`
  );
  console.log(
    '⚠️  Make sure you have committed your changes or created a backup!\n'
  );

  console.log('🔄 Renaming files...\n');

  await Promise.all(
    filesToRename.map(async ({ oldPath, newPath, relativePath }) => {
      try {
        await rename(oldPath, newPath);
        console.log(
          `✅ Renamed: ${relativePath} → ${relativePath.replace(/\.js$/, '.jsx')}`
        );
      } catch (error) {
        console.error(`❌ Error renaming ${relativePath}:`, error.message);
      }
    })
  );

  console.log('\n✨ Done! All files have been renamed.');
  console.log(
    '📝 Note: Imports without extensions will work automatically with Vite.'
  );
  console.log('⚠️  Please review the changes and test your application.');
}

main().catch(console.error);
