import { renderToPipeableStream } from 'react-dom/server';
import { PassThrough } from 'stream';

const streamToString = async (
  stream: NodeJS.ReadableStream
): Promise<string> => {
  return new Promise((resolve, reject) => {
    let result = '';
    // eslint-disable-next-line no-return-assign
    stream.on('data', (chunk) => (result += chunk.toString()));
    stream.on('end', () => resolve(result));
    stream.on('error', reject);
  });
};

export const renderComponentToString = async (
  Component: React.FC
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const passThrough: PassThrough = new PassThrough();
    const { pipe } = renderToPipeableStream(<Component />, {
      onAllReady() {
        pipe(passThrough);
        resolve(streamToString(passThrough));
      },
      onError(err) {
        reject(err);
      }
    });
  });
};
