<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import {
  Clock,
  Users,
  MoreVertical,
  CheckCircle2,
  UserCheck,
  Pencil,
  XCircle,
  Trash2,
  LogOut,
} from 'lucide-vue-next'

const props = defineProps({
  reservation: {
    type: Object,
    required: true,
  },
  selected: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits([
  'select',
  'check-in',
  'confirm',
  'release',
  'edit',
  'cancel',
  'delete',
])

const menuOpen = ref(false)
const menuRef = ref(null)

const mealCategory = computed(() => {
  const hour = parseInt(String(props.reservation.time).split(':')[0], 10)
  return !Number.isNaN(hour) && hour < 15 ? 'Lunch' : 'Dinner'
})

const mealBadgeClass = computed(() => {
  return mealCategory.value === 'Lunch'
    ? 'bg-amber-50 text-amber-800 border-amber-200/80'
    : 'bg-purple-50 text-purple-800 border-purple-200/80'
})

const statusDotClass = computed(() => {
  switch (props.reservation.status) {
    case 'Seated':
      return 'bg-emerald-500'
    case 'Confirmed':
      return 'bg-sky-500'
    case 'Pending':
      return 'bg-amber-400'
    default:
      return 'bg-stone-400'
  }
})

const statusLabel = computed(() => {
  if (props.reservation.status === 'Seated') return 'Checked-in'
  if (props.reservation.status === 'Pending') return 'Reservation'
  return props.reservation.status
})

function toggleMenu(e) {
  e.stopPropagation()
  menuOpen.value = !menuOpen.value
}

function handleAction(actionName, e) {
  e.stopPropagation()
  menuOpen.value = false
  emit(actionName, props.reservation)
}

function handleOutsideClick(e) {
  if (menuRef.value && !menuRef.value.contains(e.target)) {
    menuOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleOutsideClick)
})
</script>

<template>
  <article
    class="group relative cursor-pointer rounded-2xl border bg-white p-3.5 transition-all hover:shadow-sm"
    :class="
      selected
        ? 'border-forest-700 ring-2 ring-forest-700/15'
        : 'border-[#ebe6da] hover:border-[#d5cebe]'
    "
    @click="emit('select', reservation)"
  >
    <div class="flex items-start justify-between gap-2">
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-2">
          <span class="h-2 w-2 shrink-0 rounded-full" :class="statusDotClass"></span>
          <h3 class="truncate text-sm font-semibold text-forest-950">
            {{ reservation.name }}
          </h3>
        </div>
        <p class="mt-0.5 pl-4 text-[11px] text-stone-400">
          {{ reservation.id }} · {{ statusLabel }}
        </p>
      </div>

      <!-- Three-dot action menu -->
      <div ref="menuRef" class="relative shrink-0">
        <button
          type="button"
          class="flex h-7 w-7 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-cream-100 hover:text-forest-900"
          aria-label="Reservation actions"
          @click="toggleMenu"
        >
          <MoreVertical :size="15" />
        </button>

        <div
          v-if="menuOpen"
          class="absolute right-0 top-8 z-30 w-44 rounded-xl border border-[#e6e0d2] bg-white py-1.5 shadow-lg"
        >
          <button
            v-if="reservation.status !== 'Seated'"
            type="button"
            class="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-emerald-800 hover:bg-emerald-50"
            @click="handleAction('check-in', $event)"
          >
            <UserCheck :size="14" />
            Check In Guest
          </button>
          <button
            v-if="reservation.status === 'Pending'"
            type="button"
            class="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-sky-800 hover:bg-sky-50"
            @click="handleAction('confirm', $event)"
          >
            <CheckCircle2 :size="14" />
            Confirm Booking
          </button>
          <button
            v-if="reservation.status === 'Seated'"
            type="button"
            class="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-stone-700 hover:bg-cream-100"
            @click="handleAction('release', $event)"
          >
            <LogOut :size="14" />
            Release Table
          </button>
          <button
            type="button"
            class="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-stone-700 hover:bg-cream-100"
            @click="handleAction('edit', $event)"
          >
            <Pencil :size="14" />
            Edit Reservation
          </button>
          <button
            v-if="reservation.status !== 'Cancelled'"
            type="button"
            class="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-amber-800 hover:bg-amber-50"
            @click="handleAction('cancel', $event)"
          >
            <XCircle :size="14" />
            Cancel Booking
          </button>
          <div class="my-1 border-t border-cream-200"></div>
          <button
            type="button"
            class="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-rose-700 hover:bg-rose-50"
            @click="handleAction('delete', $event)"
          >
            <Trash2 :size="14" />
            Delete
          </button>
        </div>
      </div>
    </div>

    <!-- Details Row -->
    <div class="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
      <div class="flex items-center gap-3">
        <span class="inline-flex items-center gap-1 font-medium text-stone-700">
          <Clock :size="13" class="text-stone-400" />
          {{ reservation.time }}
        </span>
        <span class="inline-flex items-center gap-1">
          <Users :size="13" class="text-stone-400" />
          {{ reservation.guests }}
        </span>
      </div>

      <div class="flex items-center gap-1.5">
        <span
          class="rounded-md border px-2 py-0.5 text-[10px] font-semibold"
          :class="mealBadgeClass"
        >
          {{ mealCategory }}
        </span>
        <span class="rounded-md bg-forest-50 px-2 py-0.5 text-[11px] font-bold text-forest-900">
          {{ reservation.tableNumber }}
        </span>
      </div>
    </div>

    <p
      v-if="reservation.specialRequests"
      class="mt-2 truncate rounded-lg bg-cream-50 px-2.5 py-1 text-[11px] text-stone-500"
      :title="reservation.specialRequests"
    >
      {{ reservation.specialRequests }}
    </p>
  </article>
</template>
