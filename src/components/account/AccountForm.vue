<script setup lang="ts">
  import { useAccountStore } from '@/stores/accountStore';

  import AccountList from './AccountList.vue';

  const store = useAccountStore();

  const addAccount = () => {
    store.addEmptyAccount();
  };
</script>

<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center">
      <h2 class="text-xl font-semibold text-gray-800">Учетные записи</h2>

      <button
        @click="addAccount"
        class="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 4v16m8-8H4"
          />
        </svg>
        Добавить запись
      </button>
    </div>

    <div class="bg-blue-50 border border-blue-200 rounded-md p-3 text-sm text-blue-700">
      Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;
    </div>

    <AccountList />
  </div>
</template>
