<script setup lang="ts">
  import InputText from 'primevue/inputtext';
  import Password from 'primevue/password';

  interface Props {
    label: string;
    modelValue: string | null;
    type?: 'text' | 'password';
    placeholder?: string;
    error?: string;
    required?: boolean;
    maxlength?: number;
    disabled?: boolean;
  }

  withDefaults(defineProps<Props>(), {
    type: 'text',
    placeholder: '',
    error: '',
    required: false,
    disabled: false
  });

  const emit = defineEmits<{
    'update:modelValue': [value: string];
    blur: [FocusEvent];
  }>();

  const onInput = (e: Event) => {
    const target = e.target as HTMLInputElement;
    emit('update:modelValue', target.value);
  };
</script>

<template>
  <div class="flex flex-col gap-1">
    <label class="text-sm font-medium text-gray-700">
      {{ label }}
      <span v-if="required" class="text-red-500 ml-1">*</span>
    </label>

    <Password
      v-if="type === 'password'"
      :model-value="modelValue ?? ''"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :disabled="disabled"
      :invalid="!!error"
      class="w-full"
      input-class="w-full px-3 py-2 border rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
      :class="{ 'p-invalid': !!error }"
      toggle-mask
      :feedback="false"
      @input="onInput"
      @blur="$emit('blur', $event)"
    />

    <InputText
      v-else
      :type="type"
      :model-value="modelValue ?? ''"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :disabled="disabled"
      :invalid="!!error"
      class="w-full"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @blur="$emit('blur', $event)"
    />

    <p v-if="error" class="text-xs text-red-600 mt-1">
      {{ error }}
    </p>
  </div>
</template>
