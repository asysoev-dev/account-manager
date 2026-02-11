<script setup lang="ts">
  import { ref } from 'vue';

  import InputField from '@/components/ui/InputField.vue';
  import { useAccountStore } from '@/stores/accountStore';
  import type { Account } from '@/types/account.types';

  interface Props {
    account: Account;
  }

  const props = defineProps<Props>();
  const store = useAccountStore();

  const labelInput = ref(props.account.label);
  const login = ref(props.account.login);
  const password = ref(props.account.password ?? '');

  const onDelete = () => {
    store.deleteAccount(props.account.id);
  };
</script>

<template>
  <div class="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow">
    <div class="grid grid-cols-12 gap-4 items-end">
      <div class="col-span-3">
        <InputField label="Метка" :model-value="labelInput" placeholder="XXX; YYYY; MMMMMMMM" />
      </div>

      <div class="col-span-2">
        <label class="text-sm font-medium text-gray-700 block mb-1"> Тип записи </label>
        <select
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="LDAP">LDAP</option>
          <option value="LOCAL">Локальная</option>
        </select>
      </div>

      <div class="col-span-3">
        <InputField label="Логин" :model-value="login" />
      </div>

      <div class="col-span-3">
        <InputField label="Пароль" type="password" :model-value="password" />
      </div>

      <div class="col-span-1 flex justify-end">
        <button
          @click="onDelete"
          class="px-3 py-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors"
          title="Удалить запись"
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
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>
