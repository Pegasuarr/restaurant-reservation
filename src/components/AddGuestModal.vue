<script setup>
import { ref, computed, watch } from 'vue'
import { X, CalendarCheck, AlertCircle } from 'lucide-vue-next'
import {
  useReservationStore,
  TIME_SLOTS,
  RESTAURANT_AREAS,
  getTodayISO,
} from '../stores/reservationStore'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  initialDate: {
    type: String,
    default: () => getTodayISO(),
  },
  initialTable: {
    type: String,
    default: '',
  },
  editingReservation: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'saved'])

const {
  tables,
  isTableReserved,
  addReservation,
  updateReservation,
} = useReservationStore()

const today = getTodayISO()

const form = ref({
  name: '',
  email: '',
  phone: '',
  date: today,
  time: '18:30',
  guests: 2,
  area: 'Main Dining',
  tableNumber: 'T1',
  specialRequests: '',
  status: 'Confirmed',
})

const errorMessage = ref('')

const editingId = computed(() => props.editingReservation?.id || null)

const areaTables = computed(() => {
  const guestCount = Number(form.value.guests) || 1
  return tables.value
    .filter((t) => !form.value.area || t.area === form.value.area)
    .map((table) => {
      const reserved = isTableReserved(
        table.number,
        form.value.date,
        form.value.time,
        editingId.value
      )
      const tooSmall = table.capacity < guestCount
      return {
        ...table,
        reserved,
        tooSmall,
        disabled: reserved || tooSmall,
      }
    })
})

function syncDefaultTable() {
  const current = areaTables.value.find((t) => t.number === form.value.tableNumber)
  if (!current || current.disabled) {
    const firstAvailable = areaTables.value.find((t) => !t.disabled)
    if (firstAvailable) {
      form.value.tableNumber = firstAvailable.number
    } else if (areaTables.value.length > 0) {
      form.value.tableNumber = areaTables.value[0].number
    }
  }
}

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) return
    errorMessage.value = ''

    if (props.editingReservation) {
      const tableObj = tables.value.find((t) => t.number === props.editingReservation.tableNumber)
      form.value = {
        name: props.editingReservation.name,
        email: props.editingReservation.email,
        phone: props.editingReservation.phone,
        date: props.editingReservation.date,
        time: props.editingReservation.time,
        guests: props.editingReservation.guests,
        area: tableObj?.area || 'Main Dining',
        tableNumber: props.editingReservation.tableNumber,
        specialRequests: props.editingReservation.specialRequests || '',
        status: props.editingReservation.status,
      }
      return
    }

    const preTable = tables.value.find((t) => t.number === props.initialTable)
    form.value = {
      name: '',
      email: '',
      phone: '',
      date: props.initialDate || today,
      time: '18:30',
      guests: 2,
      area: preTable?.area || 'Main Dining',
      tableNumber: preTable?.number || 'T1',
      specialRequests: '',
      status: 'Confirmed',
    }
    if (!preTable) {
      syncDefaultTable()
    }
  }
)

function validateForm() {
  const { name, email, phone, date, time, guests, tableNumber } = form.value
  if (!name.trim() || !email.trim() || !phone.trim() || !date || !time || !tableNumber) {
    errorMessage.value = 'Please fill in all required fields.'
    return false
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errorMessage.value = 'Please enter a valid email address.'
    return false
  }
  if (!/^[0-9+\-()\s]{7,18}$/.test(phone.trim())) {
    errorMessage.value = 'Please enter a valid phone number (7–18 digits).'
    return false
  }
  const guestNum = Number(guests)
  if (Number.isNaN(guestNum) || guestNum < 1 || guestNum > 10) {
    errorMessage.value = 'Number of guests must be between 1 and 10.'
    return false
  }
  const tableObj = tables.value.find((t) => t.number === tableNumber)
  if (!tableObj) {
    errorMessage.value = 'Please select a valid table.'
    return false
  }
  if (tableObj.capacity < guestNum) {
    errorMessage.value = `Table ${tableObj.number} only seats ${tableObj.capacity} guests.`
    return false
  }
  if (isTableReserved(tableNumber, date, time, editingId.value)) {
    errorMessage.value = `Table ${tableNumber} is already reserved or blocked on ${date} at ${time}.`
    return false
  }
  return true
}

function handleSubmit() {
  errorMessage.value = ''
  if (!validateForm()) return

  if (editingId.value) {
    const updated = updateReservation(editingId.value, form.value)
    if (updated) {
      emit('saved', { mode: 'edit', reservation: updated })
      emit('close')
    }
  } else {
    const created = addReservation(form.value)
    emit('saved', { mode: 'create', reservation: created })
    emit('close')
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/40 p-4 backdrop-blur-xs"
      @click.self="emit('close')"
    >
      <div class="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#e6e0d2] bg-[#fcfbf7] shadow-2xl">
        <!-- Header -->
        <div class="flex items-center justify-between border-b border-[#ebe6da] bg-white px-6 py-4">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-widest text-gold-600">
              Olive &amp; Ember
            </p>
            <h2 class="font-serif text-xl font-bold text-forest-950">
              {{ editingId ? `Edit Reservation (${editingId})` : 'Add Guest Reservation' }}
            </h2>
          </div>
          <button
            type="button"
            class="rounded-xl p-1.5 text-stone-400 hover:bg-cream-100 hover:text-forest-900"
            aria-label="Close modal"
            @click="emit('close')"
          >
            <X :size="20" />
          </button>
        </div>

        <!-- Form -->
        <form class="space-y-4 p-6" @submit.prevent="handleSubmit" @input="errorMessage = ''" novalidate>
          <div class="grid gap-4 sm:grid-cols-2">
            <div class="sm:col-span-2">
              <label for="ag-name" class="block text-xs font-semibold text-stone-700">
                Customer Name *
              </label>
              <input
                id="ag-name"
                v-model="form.name"
                type="text"
                placeholder="e.g. Sophia Chen"
                class="mt-1 w-full rounded-xl border border-[#e2dccb] bg-white px-3.5 py-2 text-sm text-stone-800 outline-none focus:border-forest-700"
              />
            </div>

            <div>
              <label for="ag-email" class="block text-xs font-semibold text-stone-700">
                Email *
              </label>
              <input
                id="ag-email"
                v-model="form.email"
                type="email"
                placeholder="guest@example.com"
                class="mt-1 w-full rounded-xl border border-[#e2dccb] bg-white px-3.5 py-2 text-sm text-stone-800 outline-none focus:border-forest-700"
              />
            </div>

            <div>
              <label for="ag-phone" class="block text-xs font-semibold text-stone-700">
                Phone *
              </label>
              <input
                id="ag-phone"
                v-model="form.phone"
                type="tel"
                placeholder="+855 12 345 678"
                class="mt-1 w-full rounded-xl border border-[#e2dccb] bg-white px-3.5 py-2 text-sm text-stone-800 outline-none focus:border-forest-700"
              />
            </div>

            <div>
              <label for="ag-date" class="block text-xs font-semibold text-stone-700">
                Reservation Date *
              </label>
              <input
                id="ag-date"
                v-model="form.date"
                type="date"
                class="mt-1 w-full rounded-xl border border-[#e2dccb] bg-white px-3.5 py-2 text-sm text-stone-800 outline-none focus:border-forest-700"
                @change="syncDefaultTable"
              />
            </div>

            <div>
              <label for="ag-time" class="block text-xs font-semibold text-stone-700">
                Reservation Time *
              </label>
              <select
                id="ag-time"
                v-model="form.time"
                class="mt-1 w-full rounded-xl border border-[#e2dccb] bg-white px-3.5 py-2 text-sm text-stone-800 outline-none focus:border-forest-700"
                @change="syncDefaultTable"
              >
                <option v-for="slot in TIME_SLOTS" :key="slot" :value="slot">
                  {{ slot }}
                </option>
              </select>
            </div>

            <div>
              <label for="ag-guests" class="block text-xs font-semibold text-stone-700">
                Number of Guests *
              </label>
              <input
                id="ag-guests"
                v-model.number="form.guests"
                type="number"
                min="1"
                max="10"
                class="mt-1 w-full rounded-xl border border-[#e2dccb] bg-white px-3.5 py-2 text-sm text-stone-800 outline-none focus:border-forest-700"
                @change="syncDefaultTable"
              />
            </div>

            <div>
              <label for="ag-area" class="block text-xs font-semibold text-stone-700">
                Dining Area *
              </label>
              <select
                id="ag-area"
                v-model="form.area"
                class="mt-1 w-full rounded-xl border border-[#e2dccb] bg-white px-3.5 py-2 text-sm text-stone-800 outline-none focus:border-forest-700"
                @change="syncDefaultTable"
              >
                <option v-for="area in RESTAURANT_AREAS" :key="area" :value="area">
                  {{ area }}
                </option>
              </select>
            </div>

            <div class="sm:col-span-2">
              <label for="ag-table" class="block text-xs font-semibold text-stone-700">
                Table Selection *
              </label>
              <select
                id="ag-table"
                v-model="form.tableNumber"
                class="mt-1 w-full rounded-xl border border-[#e2dccb] bg-white px-3.5 py-2 text-sm text-stone-800 outline-none focus:border-forest-700"
              >
                <option
                  v-for="t in areaTables"
                  :key="t.number"
                  :value="t.number"
                  :disabled="t.disabled"
                >
                  {{ t.number }} · {{ t.name }} ({{ t.capacity }} seats)
                  {{ t.reserved ? '— Unavailable' : t.tooSmall ? '— Too small' : '— Available' }}
                </option>
              </select>
            </div>

            <div class="sm:col-span-2">
              <label for="ag-notes" class="block text-xs font-semibold text-stone-700">
                Special Requests
              </label>
              <textarea
                id="ag-notes"
                v-model="form.specialRequests"
                rows="2"
                placeholder="Allergies, celebration, seating preference..."
                class="mt-1 w-full rounded-xl border border-[#e2dccb] bg-white px-3.5 py-2 text-sm text-stone-800 outline-none focus:border-forest-700"
              ></textarea>
            </div>
          </div>

          <div
            v-if="errorMessage"
            class="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800"
          >
            <AlertCircle :size="15" class="mt-0.5 shrink-0" />
            <span>{{ errorMessage }}</span>
          </div>

          <div class="flex items-center justify-end gap-2.5 border-t border-[#ebe6da] pt-4">
            <button
              type="button"
              class="rounded-xl border border-[#e2dccb] bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-cream-100"
              @click="emit('close')"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="inline-flex items-center gap-1.5 rounded-xl bg-forest-900 px-5 py-2 text-xs font-semibold text-white hover:bg-forest-800"
            >
              <CalendarCheck :size="15" />
              {{ editingId ? 'Save Changes' : 'Create Reservation' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>
