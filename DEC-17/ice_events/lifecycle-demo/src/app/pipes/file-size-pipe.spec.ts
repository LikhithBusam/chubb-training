import { FileSizePipe } from './file-size-pipe';

describe('FileSizePipe', () => {

  });

  it('rejects negative and non-finite sizes', () => {
    const pipe = new FileSizePipe();
    for (const bytes of [-1, NaN, Infinity, -Infinity]) {
      expect(() => pipe.transform(bytes)).toThrow();
    }
  });

