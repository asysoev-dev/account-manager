<script setup lang="ts">
  import { useAccountStore } from '@/stores/accountStore';

  import AccountItem from './AccountItem.vue';

  const store = useAccountStore();
</script>

<template>
  <div class="space-y-4">
    <div v-if="store.accounts.length === 0" class="text-center py-8 text-gray-500">
      Нет учетных записей. Нажмите "+" чтобы добавить.
    </div>
    <div v-else class="space-y-3">
      <AccountItem v-for="account in store.accounts" :key="account.id" :account="account" />
    </div>
  </div>
</template>
