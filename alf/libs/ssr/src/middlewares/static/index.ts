import express, { Express } from 'express';
import path from 'path';

export const setupStaticMiddlewares = (app: Express): void => {
  app.use(
    express.static(path.resolve(import.meta.env.PWD || '', './build'), {
      index: false
    })
  );
};
