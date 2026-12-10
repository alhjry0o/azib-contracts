import {
  MODULE_KEYS,
  PERMISSIONS,
  SENSITIVE_PERMISSIONS,
  isModuleKey,
  isPermission,
  isSensitivePermission,
  moduleBasePermissions,
  modulePermissions,
  moduleReadPermissions,
  parsePermission,
} from '../catalog';

describe('permission catalog', () => {
  it('declares seventeen modules', () => {
    expect(MODULE_KEYS.length).toBe(17);
    expect(new Set(MODULE_KEYS).size).toBe(17);
    expect(isModuleKey('assist')).toBe(true);
    expect(isModuleKey('assistance')).toBe(false);
  });

  it('has unique ids and every id parses', () => {
    expect(new Set(PERMISSIONS).size).toBe(PERMISSIONS.length);
    for (const id of PERMISSIONS) {
      expect(isPermission(id)).toBe(true);
      expect(parsePermission(id)).not.toBeNull();
    }
  });

  it('contains exactly the ten independent sensitive permissions', () => {
    expect(SENSITIVE_PERMISSIONS.length).toBe(10);
    for (const id of SENSITIVE_PERMISSIONS) {
      expect(isPermission(id)).toBe(true);
      expect(isSensitivePermission(id)).toBe(true);
    }
    expect(isSensitivePermission('assist.application.read')).toBe(false);
  });

  it('parses module/resource/action with multi-segment resources', () => {
    expect(parsePermission('assist.docs.view_sensitive')).toEqual({
      module: 'assist',
      resource: 'docs',
      action: 'view_sensitive',
    });
    expect(parsePermission('report.export.sensitive.request')).toEqual({
      module: 'report',
      resource: 'export.sensitive',
      action: 'request',
    });
    expect(parsePermission('rbac.role.assign')?.action).toBe('assign');
  });

  it('refuses unknown ids instead of guessing a module', () => {
    expect(parsePermission('nope.thing.read')).toBeNull();
    expect(parsePermission('assist')).toBeNull();
    expect(parsePermission('')).toBeNull();
    expect(isPermission('assist.application.delete')).toBe(false);
  });

  it('base grants never include a sensitive permission', () => {
    for (const module of MODULE_KEYS) {
      const base = moduleBasePermissions(module);
      expect(base.some((id) => isSensitivePermission(id))).toBe(false);
      expect(modulePermissions(module).length).toBeGreaterThanOrEqual(base.length);
    }
  });

  it('read grants contain only read/list actions', () => {
    for (const module of MODULE_KEYS) {
      for (const id of moduleReadPermissions(module)) {
        const action = parsePermission(id)?.action ?? '';
        expect(['read', 'list']).toContain(action);
      }
    }
  });
});
