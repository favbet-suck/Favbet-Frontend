#!/usr/bin/env node

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { attempt, isError } from 'lodash-es';

const CWD = process.cwd();
const NAME = join(CWD, 'i18n-status.json');

const data = attempt(readFileSync, NAME, 'utf8');
if (isError(data)) {
  console.log(`Run 'yarn lint:i18n' first`);
  process.exit(1);
}

const list = JSON.parse(data);

for (const [name, status] of Object.entries(list)) {
  const indicator = status ? '🟢' : '🔴';
  console.log(`${indicator} ${name}`);
}
