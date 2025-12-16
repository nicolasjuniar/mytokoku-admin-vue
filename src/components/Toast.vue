<template>
  <div
    v-if="show"
    class="fixed bottom-6 right-6 px-4 py-3 rounded-lg shadow text-white"
    :class="type === 'success' ? 'bg-green-600' : 'bg-red-600'"
  >
    {{ message }}
  </div>
</template>

<script setup>
import { useToast } from "../composables/useToast"
const { show, message, type } = useToast()
</script>
