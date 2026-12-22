<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    required: true,
  },
})

const badgeClasses = computed(() => {
  switch (props.status) {
    case 'Confirmed':
    case 'Available':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200'
    case 'Pending':
      return 'bg-amber-50 text-amber-800 border-amber-200'
    case 'Seated':
      return 'bg-sky-50 text-sky-800 border-sky-200'
    case 'Completed':
      return 'bg-stone-100 text-stone-700 border-stone-200'
    case 'Cancelled':
    case 'Reserved':
      return 'bg-rose-50 text-rose-800 border-rose-200'
    default:
      return 'bg-cream-100 text-forest-900 border-cream-200'
  }
})
</script>

<template>
  <span
    class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold"
    :class="badgeClasses"
  >
    {{ status }}
  </span>
</template>
