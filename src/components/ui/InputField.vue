<script setup lang="ts"></script>

<template>
  <div class="flex flex-col gap-1">
    <label class="text-sm font-medium text-gray-700">
      label
      <span class="text-red-500 ml-1">*</span>
    </label>

    <input
      :type="'text'"
      :value="''"
      :placeholder="'Введите текст'"
      class="px-3 py-2 border rounded-md shadow-sm"
      @input="() => {}"
    />
  </div>
</template>
