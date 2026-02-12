import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

import type { Account } from '@/types/account.types';
import { parseLabels } from '@/utils/parsers';

const STORAGE_KEY = 'account-manager-data';

export const useAccountStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([]);

  function loadAccounts() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        accounts.value = JSON.parse(saved);
      } catch (e) {
        console.error('Ошибка сохранения учетной записи', e);
        accounts.value = [];
      }
    }
  }

  function addEmptyAccount() {
    const newAccount: Account = {
      id: crypto.randomUUID(),
      label: null,
      type: 'LDAP',
      login: '',
      password: null
    };
    accounts.value.push(newAccount);
  }

  function updateAccount(updatedAccount: Account) {
    const index = accounts.value.findIndex((a) => a.id === updatedAccount.id);
    if (index !== -1) {
      accounts.value[index] = updatedAccount;
    }
  }

  function deleteAccount(id: string) {
    accounts.value = accounts.value.filter((a) => a.id !== id);
  }

  function updateLabel(accountId: string, labelInput: string) {
    const account = accounts.value.find((a) => a.id === accountId);
    if (account) {
      account.label = parseLabels(labelInput);
      accounts.value = [...accounts.value];
    }
  }

  watch(
    accounts,
    (newAccounts) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newAccounts));
    },
    { deep: true }
  );

  return {
    accounts,
    loadAccounts,
    addEmptyAccount,
    updateAccount,
    deleteAccount,
    updateLabel
  };
});
