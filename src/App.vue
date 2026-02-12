<script setup lang="ts">
  import { onMounted } from 'vue';

  import AccountForm from '@/components/account/AccountForm.vue';

  import { useAccountStore } from './stores/accountStore';
  const accountStore = useAccountStore();

  onMounted(() => {
    accountStore.loadAccounts();
  });
</script>

<template>
  <main class="min-h-screen bg-gray-50 py-8">
    <div class="container mx-auto px-4 max-w-6xl">
      <div class="bg-white rounded-xl shadow-lg p-6 md:p-8">
        <AccountForm />
      </div>
    </div>
  </main>
</template>
