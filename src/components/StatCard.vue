<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  subtitle: {
    type: String,
    default: '',
  },
  tone: {
    type: String,
    default: 'forest',
  },
})

const toneMap = {
  forest: 'bg-forest-100 text-forest-800',
  gold: 'bg-gold-100 text-gold-600',
  emerald: 'bg-emerald-50 text-emerald-700',
  rose: 'bg-rose-50 text-rose-700',
}
</script>

<template>
  <div class="flex items-center gap-4 rounded-xl border border-cream-200 bg-white p-5 shadow-xs">
    <div
      class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
      :class="toneMap[tone] || toneMap.forest"
    >
      <slot name="icon" />
    </div>
    <div>
      <p class="text-xs font-medium uppercase tracking-wider text-stone-500">{{ title }}</p>
      <p class="mt-0.5 font-serif text-2xl font-bold text-forest-900">{{ value }}</p>
      <p v-if="subtitle" class="mt-0.5 text-xs text-stone-500">{{ subtitle }}</p>
    </div>
  </div>
</template>
