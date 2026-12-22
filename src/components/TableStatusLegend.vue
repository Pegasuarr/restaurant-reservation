<script setup>
defineProps({
  counts: {
    type: Object,
    default: () => ({}),
  },
})

const legendItems = [
  {
    key: 'Free',
    label: 'Free',
    swatchClass: 'bg-[#eef4ef] border-[#6b9078]',
  },
  {
    key: 'Reservation',
    label: 'Reserved',
    swatchClass: 'bg-[#fef9c3] border-[#eab308]',
  },
  {
    key: 'Confirmed',
    label: 'Confirmed',
    swatchClass: 'bg-[#dbeafe] border-[#3b82f6]',
  },
  {
    key: 'Checked-in',
    label: 'Checked-in',
    swatchClass: 'bg-[#dcfce7] border-[#16a34a]',
  },
  {
    key: 'Blocked',
    label: 'Blocked',
    swatchClass: 'bg-[#f3f4f6] border-[#6b7280]',
  },
]
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#ebe6da] bg-white/85 px-4 py-3">
    <span class="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
      Table Status
    </span>
    <div class="flex flex-wrap items-center gap-4">
      <div
        v-for="item in legendItems"
        :key="item.key"
        class="flex items-center gap-2 text-xs font-medium text-stone-700"
      >
        <span
          class="h-3.5 w-3.5 rounded-full border-2"
          :class="item.swatchClass"
        ></span>
        <span>{{ item.label }}</span>
        <span
          v-if="counts && counts[item.key] !== undefined"
          class="rounded-full bg-cream-100 px-1.5 py-0.5 text-[10px] font-semibold text-stone-500"
        >
          {{ counts[item.key] }}
        </span>
      </div>
    </div>
  </div>
</template>
