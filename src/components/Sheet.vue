<script setup>
defineProps({
  show: { type: Boolean, default: false },
  title: { type: String, default: '' },
})
defineEmits(['close'])
</script>

<template>
  <Transition name="sheet">
    <div v-if="show" class="absolute inset-0 z-50">
      <div class="absolute inset-0 bg-black/40" @click="$emit('close')" />
      <div
        class="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white p-4"
        style="padding-bottom: calc(20px + var(--safe-bottom))"
      >
        <div class="mx-auto mb-3 h-1 w-10 rounded-full bg-gray-200" />
        <h3 class="mb-3 text-sm font-medium text-gray-900">{{ title }}</h3>
        <slot />
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.sheet-enter-active,
.sheet-leave-active {
  transition: opacity 0.2s ease;
}
.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
}
</style>
