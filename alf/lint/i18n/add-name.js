import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { attempt, isError } from 'lodash-es';

const CWD = process.cwd();
const NAME = join(CWD, 'i18n-status.json');

export const addName = (name, value = false) => {
  const data = attempt(readFileSync, NAME, 'utf8');
  const current = {
    [name]: value
  };
  const names = isError(data) ? current : JSON.parse(data);
  names[name] = names[name] || value;

  writeFileSync(NAME, JSON.stringify(names, null, 2));
};
