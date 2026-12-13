<script setup>
defineProps({
  label: { type: String, required: true },
  desc: { type: String, default: '' },
})
</script>

<template>
  <div class="flex items-center justify-between gap-3 py-3">
    <div class="min-w-0">
      <p class="text-sm text-gray-900">{{ label }}</p>
      <p v-if="desc" class="mt-0.5 text-[11px] leading-snug text-gray-400">{{ desc }}</p>
    </div>
    <div class="shrink-0">
      <slot />
    </div>
  </div>
</template>
