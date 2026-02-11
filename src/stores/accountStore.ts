import { defineStore } from 'pinia';
import { ref } from 'vue';

import type { Account } from '@/types/account.types';

export const useAccountStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([]);

  function addEmptyAccount() {
    const newAccount: Account = {
      id: crypto.randomUUID(),
      label: '',
      type: 'LDAP',
      login: '',
      password: null
    };
    accounts.value.push(newAccount);
  }

  function deleteAccount(id: string) {
    accounts.value = accounts.value.filter((a) => a.id !== id);
  }

  return {
    accounts,
    addEmptyAccount,
    deleteAccount
  };
});
