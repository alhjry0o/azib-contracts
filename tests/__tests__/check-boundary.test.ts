import {
  checkFiles,
  checkSource,
  classifySpecifier,
  extractSpecifiers,
  isInsideSrc,
  resolveRelative,
} from '../../scripts/check-boundary.mjs';

const FILE = 'src/state-machines/workflow.ts';

describe('contracts boundary guard', () => {
  it('allows zod and vitest only', () => {
    expect(classifySpecifier('zod', FILE)).toBeNull();
    expect(classifySpecifier('vitest', FILE)).toBeNull();
  });

  it('rejects React, React Native, Expo and Supabase', () => {
    for (const spec of ['react', 'react-native', 'expo-notifications', '@supabase/supabase-js']) {
      expect(classifySpecifier(spec, FILE)?.reason).toBe('external-package');
    }
  });

  it('rejects any @/ alias, even one pointing inside the package', () => {
    expect(classifySpecifier('@/enums', FILE)?.reason).toBe('alias-import');
    expect(classifySpecifier('@/core/errors', FILE)?.reason).toBe('alias-import');
  });

  it('rejects absolute paths and any escape out of src', () => {
    expect(classifySpecifier('/etc/passwd', FILE)?.reason).toBe('absolute-import');
    expect(classifySpecifier('../../core/logger', FILE)?.reason).toBe('outside-src');
  });

  it('accepts relative imports that stay inside src', () => {
    expect(classifySpecifier('../errors', FILE)).toBeNull();
    expect(classifySpecifier('../enums/application-status', FILE)).toBeNull();
    expect(classifySpecifier('./guards', FILE)).toBeNull();
  });

  it('extracts every import form', () => {
    const source = [
      "import { AppError } from '../errors';",
      "import type { Result } from '../result';",
      "export * from './guards';",
      "const x = await import('../enums/index');",
    ].join('\n');
    expect(extractSpecifiers(source)).toEqual(
      expect.arrayContaining(['../errors', '../result', './guards', '../enums/index']),
    );
  });

  it('resolves relative segments without node:path', () => {
    expect(resolveRelative(FILE, '../errors')).toBe('src/errors');
    expect(resolveRelative(FILE, './guards')).toBe('src/state-machines/guards');
    expect(isInsideSrc('src/enums')).toBe(true);
    expect(isInsideSrc('scripts/check-boundary.mjs')).toBe(false);
  });

  it('checks tests too — a test may not smuggle React in', () => {
    const v = checkSource("import { render } from '@testing-library/react';", 'src/x/__tests__/a.test.ts');
    expect(v).toHaveLength(1);
    expect(v[0]?.reason).toBe('external-package');
  });

  it('ignores files outside src', () => {
    expect(checkSource("import x from 'react';", 'scripts/build.mjs')).toEqual([]);
  });

  it('aggregates violations across files', () => {
    const v = checkFiles([
      { path: FILE, source: "import a from '../errors';" },
      { path: 'src/privacy/suppression.ts', source: "import b from 'react';" },
    ]);
    expect(v).toHaveLength(1);
    expect(v[0]?.file).toBe('src/privacy/suppression.ts');
  });
});
