import { defineStore } from 'pinia'
import { ref } from 'vue'

import type { Account } from '@/types/account.types'


export const useAccountStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([])

  return {
    accounts
  }
})