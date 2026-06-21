import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
// eslint-disable-next-line import/no-extraneous-dependencies
import chalk from 'chalk';
import { isCI } from 'ci-info';
import ora, { Ora } from 'ora';
// eslint-disable-next-line import/no-extraneous-dependencies
import { table } from 'table';
import { ZodIssue } from 'zod';
import { validateSiteSettings } from './validate';

const CWD = process.cwd();
const PACKAGES = join(CWD, 'packages');
const SITE_SETTINGS_NAME = 'siteSettings.json';
const SITE_SETTINGS_DIR = 'src/components/App/';
const SITE_SETTINGS_SCHEMA =
  '../../libs/cms/src/storeSettings/schema/siteSettings';

console.log(`Validate 'siteSettings.json' inside 'packages' directory:`);

const customSchema = await importCustomSchema();

const dirs = await readdir(PACKAGES);
let invalid = false;

for (const dir of dirs) {
  const currentDir = join(PACKAGES, dir, SITE_SETTINGS_DIR);
  const path = join(currentDir, SITE_SETTINGS_NAME);
  try {
    const data = await readFile(path, 'utf8');
    const siteSettings = JSON.parse(data);
    const spinner = ora(dir).start();

    const errors = validateSiteSettings(siteSettings, customSchema);

    if (!errors.length) {
      if (!isCI) {
        spinner.succeed();
      }
      continue;
    }

    reportValidationErrors({ dir, path, errors, spinner });
    invalid = true;
  } catch (error) {
    console.warn(
      `Skipping ${dir}: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}

if (invalid) {
  process.exit(1);
}

async function importCustomSchema() {
  try {
    const module = await import(SITE_SETTINGS_SCHEMA);
    return module.SiteSettingsSchema;
  } catch (error) {
    console.error('Failed to import shared schema:', error);
    return undefined;
  }
}

function reportValidationErrors({
  dir,
  path,
  errors,
  spinner
}: {
  dir: string;
  path: string;
  errors: ZodIssue[];
  spinner: Ora;
}) {
  if (!isCI) {
    spinner.fail(dir);
  }
  console.error(`Invalid 'siteSettings' found at: '${path}'`);

  for (const { code, path: pathError, message } of errors) {
    process.stdout.write(
      table([
        ['code', chalk.red(code)],
        ['message', chalk.red(`${message} at '${pathError.join('.')}'`)]
      ])
    );
  }
}
