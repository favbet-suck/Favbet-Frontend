import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';
import fs from 'fs';
import path from 'path';

export const loadDotEnvFiles = (mode, envDir) => {
  // Ensure NODE_ENV is set for downstream tooling.
  if (!process.env.NODE_ENV) {
    process.env.NODE_ENV = mode;
  }

  // Resolve .env files in priority order.
  const dotenvBase = path.resolve(envDir, '.env');
  const dotenvDefault = path.resolve(
    __dirname,
    '../../../webpack/.env.default'
  );
  const dotenvFiles = [
    `${dotenvBase}.${mode}.local`,
    // Skip .env.local in test to keep test runs deterministic.
    mode !== 'test' && `${dotenvBase}.local`,
    `${dotenvBase}.${mode}`,
    dotenvBase,
    dotenvDefault
  ].filter(Boolean);

  // Load existing files in order, expanding nested vars.
  dotenvFiles.forEach((dotenvFile) => {
    if (fs.existsSync(dotenvFile)) {
      dotenvExpand.expand(
        dotenv.config({
          path: dotenvFile
        })
      );
    }
  });
};
