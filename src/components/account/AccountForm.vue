<script setup lang="ts">
  import Button from 'primevue/button';

  import { useAccountStore } from '@/stores/accountStore';

  import AccountList from './AccountList.vue';

  const store = useAccountStore();

  const addAccount = () => {
    store.addEmptyAccount();
  };
</script>

<template>
  <div class="space-y-6">
    <div class="grid grid-cols-12 gap-4 items-center">
      <h2 class="col-span-12 lg:col-span-9 text-xl font-semibold text-gray-800">Учетные записи</h2>

      <Button
        class="col-span-12 lg:col-span-3 flex items-center gap-2 px-4 py-2 text-white font-medium rounded-md shadow-sm transition-colors !border-transparent"
        label="Добавить запись"
        icon="pi pi-plus"
        severity="primary"
        @click="addAccount"
      />
    </div>

    <div class="bg-green-50 border border-green-200 rounded-md p-3 text-sm text-green-700">
      Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;
    </div>

    <AccountList />
  </div>
</template>
