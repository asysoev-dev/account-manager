import { describe, expect, it } from 'vitest';

import { useValidation } from '../composables/useValidation';

describe('useValidation', () => {
  const validation = useValidation();

  describe('validateLogin', () => {
    it('должен требовать непустой логин', () => {
      expect(validation.validateLogin('')).toBe('Логин обязателен для заполнения');
      expect(validation.validateLogin('   ')).toBe('Логин обязателен для заполнения');
    });

    it('должен ограничивать длину 100 символов', () => {
      expect(validation.validateLogin('a'.repeat(101))).toBe('Максимальная длина 100 символов');
    });

    it('должен пропускать валидный логин', () => {
      expect(validation.validateLogin('admin')).toBeNull();
      expect(validation.validateLogin('a'.repeat(100))).toBeNull();
    });
  });

  describe('validatePassword', () => {
    it('должен пропускать null для LDAP', () => {
      expect(validation.validatePassword(null, 'LDAP')).toBeNull();
      expect(validation.validatePassword('', 'LDAP')).toBeNull();
    });

    it('должен требовать пароль для LOCAL', () => {
      expect(validation.validatePassword('', 'LOCAL')).toBe('Пароль обязателен для заполнения');
      expect(validation.validatePassword('   ', 'LOCAL')).toBe('Пароль обязателен для заполнения');
    });

    it('должен ограничивать длину пароля 100 символов', () => {
      expect(validation.validatePassword('a'.repeat(101), 'LOCAL')).toBe(
        'Максимальная длина 100 символов'
      );
    });

    it('должен пропускать валидный пароль', () => {
      expect(validation.validatePassword('secret', 'LOCAL')).toBeNull();
    });
  });
});
