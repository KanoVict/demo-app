<script setup>
defineProps({
  tabs: { type: Array, required: true },
  modelValue: { type: String, default: '' },
  color: { type: String, default: '#ff4d6d' },
})
defineEmits(['update:modelValue'])
</script>

<template>
  <div class="no-scrollbar flex gap-2 overflow-x-auto">
    <button
      v-for="t in tabs"
      :key="t"
      class="shrink-0 rounded-full px-3.5 py-1.5 text-[13px] transition-colors"
      :style="modelValue === t ? { background: color, color: '#fff' } : { background: '#f3f3f5', color: '#6b6b73' }"
      @click="$emit('update:modelValue', t)"
    >
      {{ t }}
    </button>
  </div>
</template>
