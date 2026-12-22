<script setup>
import { ref, computed, watch } from 'vue'
import {
  X,
  Users,
  Clock,
  Calendar,
  Mail,
  Phone,
  MapPin,
  UserCheck,
  CheckCircle2,
  LogOut,
  Lock,
  Unlock,
  Plus,
  Pencil,
  CalendarPlus,
} from 'lucide-vue-next'
import { RESERVATION_STATUSES } from '../stores/reservationStore'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  table: {
    type: Object,
    default: null,
  },
  status: {
    type: String,
    default: 'Free',
  },
  reservation: {
    type: Object,
    default: null,
  },
  selectedDate: {
    type: String,
    required: true,
  },
  assignableReservations: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits([
  'close',
  'check-in',
  'change-status',
  'release-table',
  'toggle-block',
  'assign-reservation',
  'add-guest-to-table',
  'edit-reservation',
])

const selectedAssignId = ref('')

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      selectedAssignId.value = ''
    }
  }
)

const statusBadgeClass = computed(() => {
  switch (props.status) {
    case 'Reservation':
      return 'bg-[#fef9c3] border-[#eab308]/60 text-[#713f12]'
    case 'Confirmed':
      return 'bg-[#dbeafe] border-[#60a5fa]/70 text-[#1e3a8a]'
    case 'Checked-in':
      return 'bg-[#dcfce7] border-[#22c55e]/70 text-[#14532d]'
    case 'Blocked':
      return 'bg-[#f3f4f6] border-[#9ca3af]/80 text-[#374151]'
    default:
      return 'bg-[#eef4ef] border-[#73957f]/70 text-[#23422e]'
  }
})

const displayStatusLabel = computed(() => {
  if (props.status === 'Reservation') return 'Reserved'
  return props.status
})

const suitableReservations = computed(() => {
  if (!props.table) return []
  return props.assignableReservations.filter(
    (r) =>
      r.tableNumber !== props.table.number &&
      r.guests <= props.table.capacity &&
      r.status !== 'Cancelled' &&
      r.status !== 'Completed'
  )
})

function handleAssign() {
  if (!selectedAssignId.value || !props.table) return
  emit('assign-reservation', {
    reservationId: selectedAssignId.value,
    tableNumber: props.table.number,
  })
  selectedAssignId.value = ''
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open && table"
      class="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/40 p-4 backdrop-blur-xs"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-lg overflow-hidden rounded-3xl border border-[#e6e0d2] bg-[#fcfbf7] shadow-2xl">
        <!-- Header -->
        <div class="flex items-start justify-between border-b border-[#ebe6da] bg-white px-6 py-5">
          <div>
            <div class="flex items-center gap-2.5">
              <span class="font-serif text-2xl font-bold text-forest-950">
                Table {{ table.number }}
              </span>
              <span
                class="rounded-full border px-2.5 py-0.5 text-xs font-semibold"
                :class="statusBadgeClass"
              >
                {{ displayStatusLabel }}
              </span>
            </div>
            <p class="mt-1 flex flex-wrap items-center gap-3 text-xs text-stone-500">
              <span class="font-medium text-stone-700">{{ table.name }}</span>
              <span class="inline-flex items-center gap-1">
                <MapPin :size="12" /> {{ table.zone }}
              </span>
              <span class="inline-flex items-center gap-1">
                <Users :size="12" /> {{ table.capacity }} seats
              </span>
            </p>
          </div>

          <button
            type="button"
            class="rounded-xl p-1.5 text-stone-400 transition-colors hover:bg-cream-100 hover:text-forest-900"
            aria-label="Close panel"
            @click="emit('close')"
          >
            <X :size="20" />
          </button>
        </div>

        <!-- Body -->
        <div class="space-y-5 p-6">
          <!-- Active Reservation Details -->
          <div
            v-if="reservation"
            class="rounded-2xl border border-[#ebe6da] bg-white p-4 shadow-2xs"
          >
            <div class="flex items-start justify-between gap-3">
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                  Customer · {{ reservation.id }}
                </p>
                <h3 class="mt-0.5 font-serif text-lg font-bold text-forest-950">
                  {{ reservation.name }}
                </h3>
              </div>
              <button
                type="button"
                class="inline-flex items-center gap-1 rounded-lg border border-cream-300 bg-cream-50 px-2.5 py-1 text-xs font-semibold text-forest-900 hover:bg-cream-100"
                @click="emit('edit-reservation', reservation)"
              >
                <Pencil :size="12" />
                Edit
              </button>
            </div>

            <div class="mt-3 grid grid-cols-2 gap-2.5 text-xs text-stone-600">
              <div class="flex items-center gap-2">
                <Calendar :size="14" class="text-forest-700" />
                <span>{{ reservation.date }}</span>
              </div>
              <div class="flex items-center gap-2">
                <Clock :size="14" class="text-forest-700" />
                <span>{{ reservation.time }}</span>
              </div>
              <div class="flex items-center gap-2">
                <Users :size="14" class="text-forest-700" />
                <span>{{ reservation.guests }} guests</span>
              </div>
              <div class="flex items-center gap-2">
                <Phone :size="14" class="text-forest-700" />
                <span>{{ reservation.phone }}</span>
              </div>
              <div class="col-span-2 flex items-center gap-2 truncate">
                <Mail :size="14" class="shrink-0 text-forest-700" />
                <span class="truncate">{{ reservation.email }}</span>
              </div>
            </div>

            <p
              v-if="reservation.specialRequests"
              class="mt-3 rounded-xl bg-cream-50 px-3 py-2 text-xs text-stone-600"
            >
              <span class="font-semibold text-stone-700">Note:</span>
              {{ reservation.specialRequests }}
            </p>

            <!-- Status Selector -->
            <div class="mt-4 flex items-center justify-between gap-3 border-t border-cream-100 pt-3">
              <label for="panel-res-status" class="text-xs font-semibold text-stone-600">
                Change Status
              </label>
              <select
                id="panel-res-status"
                :value="reservation.status"
                class="rounded-xl border border-cream-300 bg-cream-50 px-3 py-1.5 text-xs font-semibold text-forest-900 outline-none focus:border-forest-700"
                @change="emit('change-status', { id: reservation.id, status: $event.target.value })"
              >
                <option v-for="st in RESERVATION_STATUSES" :key="st" :value="st">
                  {{ st }}
                </option>
              </select>
            </div>
          </div>

          <!-- Free Table State -->
          <div
            v-else-if="status === 'Free'"
            class="space-y-4 rounded-2xl border border-[#ebe6da] bg-white p-4"
          >
            <div class="flex items-center justify-between gap-3">
              <div>
                <p class="text-sm font-semibold text-forest-950">Table is Available</p>
                <p class="text-xs text-stone-500">
                  Add a new guest or assign an existing booking for {{ selectedDate }}.
                </p>
              </div>
              <button
                type="button"
                class="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-forest-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-forest-800"
                @click="emit('add-guest-to-table', table)"
              >
                <Plus :size="14" />
                Add Guest
              </button>
            </div>

            <div v-if="suitableReservations.length > 0" class="border-t border-cream-100 pt-3">
              <label class="block text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                Assign Existing Reservation
              </label>
              <div class="mt-2 flex gap-2">
                <select
                  v-model="selectedAssignId"
                  class="flex-1 rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs text-stone-800 outline-none focus:border-forest-700"
                >
                  <option value="" disabled>Select a booking (≤ {{ table.capacity }} guests)...</option>
                  <option v-for="r in suitableReservations" :key="r.id" :value="r.id">
                    {{ r.name }} · {{ r.time }} ({{ r.guests }}p · {{ r.tableNumber }})
                  </option>
                </select>
                <button
                  type="button"
                  :disabled="!selectedAssignId"
                  class="inline-flex items-center gap-1.5 rounded-xl bg-forest-100 px-3.5 py-2 text-xs font-semibold text-forest-900 transition-colors hover:bg-forest-200 disabled:cursor-not-allowed disabled:opacity-50"
                  @click="handleAssign"
                >
                  <CalendarPlus :size="14" />
                  Assign
                </button>
              </div>
            </div>
          </div>

          <!-- Blocked Table State -->
          <div
            v-else-if="status === 'Blocked'"
            class="rounded-2xl border border-stone-200 bg-stone-100/80 p-4 text-xs text-stone-600"
          >
            <p class="font-semibold text-stone-800">Table {{ table.number }} is currently blocked</p>
            <p class="mt-1">
              Blocked tables cannot be booked for {{ selectedDate }}. Unblock this table to make it available.
            </p>
          </div>

          <!-- Staff Quick Actions -->
          <div class="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            <div class="flex flex-wrap gap-2">
              <button
                v-if="reservation && reservation.status !== 'Seated'"
                type="button"
                class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                @click="emit('check-in', reservation)"
              >
                <UserCheck :size="14" />
                Check In Guest
              </button>

              <button
                v-if="reservation && reservation.status === 'Pending'"
                type="button"
                class="inline-flex items-center gap-1.5 rounded-xl bg-sky-100 px-3.5 py-2 text-xs font-semibold text-sky-900 hover:bg-sky-200"
                @click="emit('change-status', { id: reservation.id, status: 'Confirmed' })"
              >
                <CheckCircle2 :size="14" />
                Confirm
              </button>

              <button
                v-if="reservation"
                type="button"
                class="inline-flex items-center gap-1.5 rounded-xl border border-cream-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-cream-100"
                @click="emit('release-table', table)"
              >
                <LogOut :size="14" />
                Release Table
              </button>
            </div>

            <button
              v-if="!reservation"
              type="button"
              class="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors"
              :class="
                status === 'Blocked'
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'border-stone-300 bg-stone-100 text-stone-700 hover:bg-stone-200'
              "
              @click="emit('toggle-block', table)"
            >
              <Unlock v-if="status === 'Blocked'" :size="14" />
              <Lock v-else :size="14" />
              {{ status === 'Blocked' ? 'Unblock Table' : 'Block Table' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
