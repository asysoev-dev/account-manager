import { computed, ref } from 'vue';

import type { AccountType } from '@/types/account.types';

interface ValidationErrors {
  login?: string;
  password?: string;
  label?: string;
}

export function useValidation() {
  const errors = ref<ValidationErrors>({});
  const touched = ref<Record<string, boolean>>({});

  const validateLogin = (value: string): string | null => {
    if (!value.trim()) {
      return 'Логин обязателен для заполнения';
    }
    if (value.length > 100) {
      return 'Максимальная длина 100 символов';
    }
    return null;
  };

  const validatePassword = (value: string | null, type: AccountType): string | null => {
    if (type === 'LDAP') {
      return null;
    }

    if (!value || !value.trim()) {
      return 'Пароль обязателен для заполнения';
    }
    if (value.length > 100) {
      return 'Максимальная длина 100 символов';
    }
    return null;
  };

  const validateLabel = (value: string): string | null => {
    if (value.length > 50) {
      return 'Максимум 50 символов';
    }
    return null;
  };

  const isValid = computed(() => {
    return Object.keys(errors.value).length === 0;
  });

  const clearError = (field: keyof ValidationErrors) => {
    const newErrors = { ...errors.value };
    delete newErrors[field];
    errors.value = newErrors;
  };

  const setTouched = (field: string) => {
    touched.value[field] = true;
  };

  return {
    errors,
    touched,
    validateLogin,
    validatePassword,
    validateLabel,
    isValid,
    clearError,
    setTouched
  };
}
