import '@testing-library/jest-dom';
import testEnv from './test/test-env';

declare global {
  interface ImportMeta {
    env: typeof testEnv.env;
  }
}

Object.defineProperty(globalThis, 'import', {
  value: { meta: testEnv }
});