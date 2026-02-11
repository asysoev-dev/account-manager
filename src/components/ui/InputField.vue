<script setup lang="ts">
interface Props {
  label: string
  modelValue: string
  type?: 'text' | 'password'
  placeholder?: string

}

withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
})
</script>

<template>
  <div class="flex flex-col gap-1">
    <label class="text-sm font-medium text-gray-700">
      {{ label }}
      <span class="text-red-500 ml-1">*</span>
    </label>

    <input
      :type="'text'"
      :value="modelValue"
      :placeholder="'Введите текст'"
      class="px-3 py-2 border rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
      @input="() => {}"
    />
  </div>
</template>
