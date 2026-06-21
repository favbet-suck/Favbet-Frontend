import fs from 'fs';
import path from 'path';
import { Markup } from '../../../types/types';

export const generateMarkups = (): { markup: Markup; ssrMarkup: Markup } => {
  const indexFile = path.resolve('./build/index.html');
  const markup: Markup = fs.readFileSync(indexFile, 'utf8');
  const ssrHtml = path.resolve('./build/ssr.html');
  const ssrMarkup: Markup = fs.readFileSync(ssrHtml, 'utf8');

  return { markup, ssrMarkup };
};
