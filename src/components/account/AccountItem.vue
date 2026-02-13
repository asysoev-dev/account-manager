<script setup lang="ts">
  import Button from 'primevue/button';
  import Select from 'primevue/select';
  import { computed, ref } from 'vue';

  import InputField from '@/components/ui/InputField.vue';
  import { useValidation } from '@/composables/useValidation';
  import { useAccountStore } from '@/stores/accountStore';
  import type { Account, AccountType } from '@/types/account.types';
  import { parseLabels, stringifyLabels } from '@/utils/parsers';

  interface Props {
    account: Account;
  }

  const props = defineProps<Props>();
  const store = useAccountStore();

  const labelInput = ref(stringifyLabels(props.account.label));
  const type = ref<AccountType>(props.account.type);
  const login = ref(props.account.login);
  const password = ref(props.account.password ?? '');

  const typeOptions = [
    { label: 'LDAP', value: 'LDAP' },
    { label: 'Локальная', value: 'LOCAL' }
  ];

  const validation = useValidation();

  const validateForm = () => {
    const errors: Record<string, string> = {};

    const loginError = validation.validateLogin(login.value);
    if (loginError) errors.login = loginError;

    if (type.value === 'LOCAL') {
      const passwordError = validation.validatePassword(password.value, type.value);
      if (passwordError) errors.password = passwordError;
    }

    const labelError = validation.validateLabel(labelInput.value);
    if (labelError) errors.label = labelError;

    validation.errors.value = errors;
    return Object.keys(errors).length === 0;
  };

  const saveAccount = () => {
    if (!validateForm()) return;

    const updatedAccount: Account = {
      id: props.account.id,
      label: parseLabels(labelInput.value),
      type: type.value,
      login: login.value.trim(),
      password: type.value === 'LDAP' ? null : password.value.trim()
    };

    store.updateAccount(updatedAccount);
  };

  const onBlur = () => {
    saveAccount();
  };

  const onTypeChange = () => {
    if (type.value === 'LDAP') {
      password.value = '';
    }
    saveAccount();
  };

  const onDelete = () => {
    store.deleteAccount(props.account.id);
  };

  const showPassword = computed(() => type.value === 'LOCAL');
</script>

<template>
  <div class="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow">
    <div class="grid grid-cols-12 gap-4 items-start">
      <div class="col-span-12 lg:col-span-3">
        <InputField
          label="Метка"
          :model-value="labelInput"
          :error="validation.errors.value.label"
          :maxlength="50"
          placeholder="label; LABEL; label"
          @update:model-value="labelInput = $event"
          @blur="onBlur"
        />
      </div>

      <div class="col-span-12 lg:col-span-2">
        <label class="text-sm font-medium text-gray-700 block mb-1">Тип записи</label>
        <Select
          v-model="type"
          :options="typeOptions"
          optionLabel="label"
          optionValue="value"
          placeholder="Выберите тип"
          class="w-full"
          @change="onTypeChange"
        />
      </div>

      <div
        :class="['col-span-12', { 'lg:col-span-6': !showPassword, 'lg:col-span-3': showPassword }]"
      >
        <InputField
          label="Логин"
          :model-value="login"
          :error="validation.errors.value.login"
          :required="true"
          :maxlength="100"
          @update:model-value="login = $event"
          @blur="onBlur"
        />
      </div>

      <div v-if="showPassword" class="col-span-12 lg:col-span-3">
        <InputField
          label="Пароль"
          type="password"
          :model-value="password"
          :error="validation.errors.value.password"
          :required="true"
          :maxlength="100"
          @update:model-value="password = $event"
          @blur="onBlur"
        />
      </div>

      <div class="col-span-12 lg:col-span-1 flex justify-end mt-6">
        <Button
          class="px-3 py-2 w-full text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors !border-transparent"
          title="Удалить запись"
          icon="pi pi-trash"
          severity="secondary"
          @click="onDelete"
        />
      </div>
    </div>
  </div>
</template>
