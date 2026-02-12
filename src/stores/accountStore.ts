import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

import type { Account } from '@/types/account.types';
import { parseLabels } from '@/utils/parsers';

export const useAccountStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([]);

  function addEmptyAccount() {
    const newAccount: Account = {
      id: crypto.randomUUID(),
      label: null,
      type: 'LOCAL',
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


  return {
    accounts,
    addEmptyAccount,
    updateAccount,
    deleteAccount,
    updateLabel
  };
});
