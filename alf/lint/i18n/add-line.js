import { readFileSync, writeFileSync } from 'node:fs';
import { attempt, isError } from 'lodash-es';

const deduplicate = (a) => [...new Set(a)];

export const addLine = (name, key) => {
  const data = attempt(readFileSync, name, 'utf8');
  const lines = isError(data) ? [] : deduplicate(JSON.parse(data));

  lines.push(key);
  writeFileSync(name, JSON.stringify(lines, null, 2));
};
