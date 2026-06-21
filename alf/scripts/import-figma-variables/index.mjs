#!/usr/bin/env node
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { search } from '@inquirer/prompts';
import { mergeCSSVariables } from './utils.mjs';

const THEMES_PATH = './libs/themes/src/themes';
const SOURCE_FILE_NAME = 'figma.txt';

validateSourceAndTargets();

const currentTarget = await chooseFile();

console.log(`Importing variables from ${SOURCE_FILE_NAME} to ${currentTarget}`);

const sourceFileContent = readFileSync(
  join(THEMES_PATH, SOURCE_FILE_NAME),
  'utf-8'
);

const targetFileContent = readFileSync(
  join(THEMES_PATH, currentTarget),
  'utf-8'
);

const modifiedTargetContent = mergeCSSVariables(
  sourceFileContent,
  targetFileContent
);

const path = join(THEMES_PATH, currentTarget);
writeFileSync(path, modifiedTargetContent, 'utf-8');

console.log('Done');

async function chooseFile() {
  const files = readdirSync(THEMES_PATH).filter((fileName) =>
    fileName.toLowerCase().endsWith('.css')
  );
  const choices = files.map((file) => ({
    name: file.replace(/\.css/gi, ''),
    value: file,
    key: file
  }));

  try {
    return search({
      message: 'Select target file',
      source: (input) => {
        if (!input) {
          return choices;
        }

        return choices.filter((choice) =>
          choice.name.toLowerCase().includes(input.toLowerCase())
        );
      }
    });
  } catch (ex) {
    if (ex?.name === 'ExitPromptError') {
      throw ex;
    }
  }
}

function validateSourceAndTargets() {
  if (!existsSync(join(THEMES_PATH, SOURCE_FILE_NAME))) {
    console.error(
      `Source file ${THEMES_PATH}/${SOURCE_FILE_NAME} does not exist. Paste your figma tokens into this file and save it.`
    );
    process.exit(1);
  }

  if (!existsSync(join(THEMES_PATH, ''))) {
    console.error(`Themes dir "${THEMES_PATH}" does not exist`);
    process.exit(1);
  }
}
