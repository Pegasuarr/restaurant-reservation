<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import {
  CalendarCheck,
  AlertCircle,
  CheckCircle2,
  RotateCcw,
  Users,
  Clock,
  Info,
} from 'lucide-vue-next'
import {
  useReservationStore,
  TIME_SLOTS,
  getTodayISO,
} from '../stores/reservationStore'

const route = useRoute()
const router = useRouter()

const {
  tables,
  isTableReserved,
  getReservationById,
  addReservation,
  updateReservation,
} = useReservationStore()

const today = getTodayISO()
const editingId = ref(null)

// Reactive form state using ref()
const form = ref({
  name: '',
  email: '',
  phone: '',
  date: today,
  time: '18:30',
  guests: 2,
  tableNumber: 'T1',
  specialRequests: '',
})

const errorMessage = ref('')
const successMessage = ref('')
const lastBookedId = ref('')

// Computed: filter tables that can fit the requested number of guests and check if already reserved
const tableOptions = computed(() => {
  const guestCount = Number(form.value.guests) || 1
  return tables.value.map((table) => {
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

// Computed: validation condition check for quick visual feedback
const isEmailValid = computed(() => {
  if (!form.value.email) return true
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email.trim())
})

const isPhoneValid = computed(() => {
  if (!form.value.phone) return true
  return /^[0-9+\-()\s]{7,18}$/.test(form.value.phone.trim())
})

const selectedTableInfo = computed(() => {
  return tables.value.find((t) => t.number === form.value.tableNumber) || null
})

// Clear feedback messages on @input
function clearMessages() {
  errorMessage.value = ''
  successMessage.value = ''
}

// Handle @change on guest count or date/time to auto-select an available suitable table if current becomes invalid
function handleScheduleOrGuestChange() {
  clearMessages()
  const guests = Number(form.value.guests)
  if (!Number.isNaN(guests)) {
    if (guests < 1) form.value.guests = 1
    if (guests > 10) form.value.guests = 10
  }

  const currentOption = tableOptions.value.find((t) => t.number === form.value.tableNumber)
  if (!currentOption || currentOption.disabled) {
    const firstAvailable = tableOptions.value.find((t) => !t.disabled)
    if (firstAvailable) {
      form.value.tableNumber = firstAvailable.number
    }
  }
}

// Validation function
function validateForm() {
  const { name, email, phone, date, time, guests, tableNumber } = form.value

  if (!name.trim() || !email.trim() || !phone.trim() || !date || !time || !tableNumber) {
    errorMessage.value = 'Please fill in all required fields marked with *.'
    return false
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errorMessage.value = 'Please enter a valid email address (e.g. name@example.com).'
    return false
  }

  if (!/^[0-9+\-()\s]{7,18}$/.test(phone.trim())) {
    errorMessage.value = 'Please enter a valid phone number (7–18 digits).'
    return false
  }

  if (date < today) {
    errorMessage.value = 'Reservation date cannot be in the past.'
    return false
  }

  const guestNum = Number(guests)
  if (Number.isNaN(guestNum) || guestNum < 1 || guestNum > 10) {
    errorMessage.value = 'Number of guests must be between 1 and 10.'
    return false
  }

  const tableObj = tables.value.find((t) => t.number === tableNumber)
  if (!tableObj) {
    errorMessage.value = 'Please select a valid restaurant table.'
    return false
  }

  if (tableObj.capacity < guestNum) {
    errorMessage.value = `Table ${tableObj.number} only seats ${tableObj.capacity} guests. Please select a larger table.`
    return false
  }

  if (isTableReserved(tableNumber, date, time, editingId.value)) {
    errorMessage.value = `Table ${tableNumber} is already reserved on ${date} at ${time}. Please choose another table or time.`
    return false
  }

  return true
}

// Form submission handler (@submit.prevent)
function handleSubmit() {
  clearMessages()

  if (!validateForm()) {
    return
  }

  if (editingId.value) {
    const updated = updateReservation(editingId.value, form.value)
    if (updated) {
      successMessage.value = `Reservation ${updated.id} for ${updated.name} has been updated.`
      lastBookedId.value = updated.id
      editingId.value = null
      resetForm(false)
    } else {
      errorMessage.value = 'Could not find the reservation to update.'
    }
  } else {
    const created = addReservation(form.value)
    successMessage.value = `Table ${created.tableNumber} reserved for ${created.name} on ${created.date} at ${created.time} (ID: ${created.id}).`
    lastBookedId.value = created.id
    resetForm(false)
  }
}

// Reset / clear form function
function resetForm(clearAlerts = true) {
  form.value = {
    name: '',
    email: '',
    phone: '',
    date: today,
    time: '18:30',
    guests: 2,
    tableNumber: 'T1',
    specialRequests: '',
  }
  editingId.value = null
  if (clearAlerts) {
    clearMessages()
  }
  handleScheduleOrGuestChange()
  if (route.query.edit || route.query.table) {
    router.replace({ path: '/reserve' })
  }
}

onMounted(() => {
  // Support editing an existing reservation via /reserve?edit=RES-1001
  if (route.query.edit) {
    const existing = getReservationById(String(route.query.edit))
    if (existing) {
      editingId.value = existing.id
      form.value = {
        name: existing.name,
        email: existing.email,
        phone: existing.phone,
        date: existing.date,
        time: existing.time,
        guests: existing.guests,
        tableNumber: existing.tableNumber,
        specialRequests: existing.specialRequests || '',
      }
      return
    }
  }

  // Support pre-filling from Table Availability page (/reserve?table=T4&date=...&time=...)
  if (route.query.date && String(route.query.date) >= today) {
    form.value.date = String(route.query.date)
  }
  if (route.query.time && TIME_SLOTS.includes(String(route.query.time))) {
    form.value.time = String(route.query.time)
  }
  if (route.query.table) {
    const requestedTable = tables.value.find((t) => t.number === String(route.query.table))
    if (requestedTable) {
      form.value.tableNumber = requestedTable.number
      if (form.value.guests > requestedTable.capacity) {
        form.value.guests = requestedTable.capacity
      }
    }
  } else {
    handleScheduleOrGuestChange()
  }
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <!-- Page Header -->
    <div class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          Online Booking
        </p>
        <h1 class="mt-1 font-serif text-3xl font-bold text-forest-900 sm:text-4xl">
          {{ editingId ? `Edit Reservation (${editingId})` : 'Reserve a Table' }}
        </h1>
        <p class="mt-2 text-sm text-stone-600">
          Complete the form below to book your table. Fields marked with * are required.
        </p>
      </div>
      <RouterLink
        to="/tables"
        class="inline-flex items-center gap-2 self-start rounded-lg border border-cream-300 bg-white px-4 py-2 text-xs font-semibold text-forest-900 hover:bg-cream-100"
      >
        Browse Table Floor Plan →
      </RouterLink>
    </div>

    <div class="grid gap-8 lg:grid-cols-12">
      <!-- Reservation Form -->
      <section class="rounded-2xl border border-cream-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-8">
        <form @submit.prevent="handleSubmit" @input="clearMessages" novalidate>
          <div class="grid gap-5 sm:grid-cols-2">
            <!-- Customer Full Name -->
            <div class="sm:col-span-2">
              <label for="res-name" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                Customer Full Name *
              </label>
              <input
                id="res-name"
                v-model="form.name"
                type="text"
                required
                placeholder="e.g. Sophia Chen"
                class="mt-1.5 w-full rounded-lg border border-cream-300 bg-cream-50/40 px-3.5 py-2.5 text-sm text-stone-800 outline-none focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
              />
            </div>

            <!-- Email Address -->
            <div>
              <label for="res-email" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                Email Address *
              </label>
              <input
                id="res-email"
                v-model="form.email"
                type="email"
                required
                placeholder="you@example.com"
                class="mt-1.5 w-full rounded-lg border bg-cream-50/40 px-3.5 py-2.5 text-sm text-stone-800 outline-none focus:bg-white focus:ring-2"
                :class="
                  isEmailValid
                    ? 'border-cream-300 focus:border-forest-700 focus:ring-forest-700/15'
                    : 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                "
              />
              <p v-if="!isEmailValid" class="mt-1 text-xs text-rose-600">
                Invalid email format.
              </p>
            </div>

            <!-- Phone Number -->
            <div>
              <label for="res-phone" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                Phone Number *
              </label>
              <input
                id="res-phone"
                v-model="form.phone"
                type="tel"
                required
                placeholder="+855 12 345 678"
                class="mt-1.5 w-full rounded-lg border bg-cream-50/40 px-3.5 py-2.5 text-sm text-stone-800 outline-none focus:bg-white focus:ring-2"
                :class="
                  isPhoneValid
                    ? 'border-cream-300 focus:border-forest-700 focus:ring-forest-700/15'
                    : 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                "
              />
              <p v-if="!isPhoneValid" class="mt-1 text-xs text-rose-600">
                Enter 7–18 digits (may include +, -, spaces).
              </p>
            </div>

            <!-- Reservation Date -->
            <div>
              <label for="res-date" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                Reservation Date *
              </label>
              <input
                id="res-date"
                v-model="form.date"
                type="date"
                :min="today"
                required
                @change="handleScheduleOrGuestChange"
                class="mt-1.5 w-full rounded-lg border border-cream-300 bg-cream-50/40 px-3.5 py-2.5 text-sm text-stone-800 outline-none focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
              />
            </div>

            <!-- Reservation Time -->
            <div>
              <label for="res-time" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                Reservation Time *
              </label>
              <select
                id="res-time"
                v-model="form.time"
                required
                @change="handleScheduleOrGuestChange"
                class="mt-1.5 w-full rounded-lg border border-cream-300 bg-cream-50/40 px-3.5 py-2.5 text-sm text-stone-800 outline-none focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
              >
                <option v-for="slot in TIME_SLOTS" :key="slot" :value="slot">
                  {{ slot }}
                </option>
              </select>
            </div>

            <!-- Number of Guests -->
            <div>
              <label for="res-guests" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                Number of Guests * (1–10)
              </label>
              <input
                id="res-guests"
                v-model.number="form.guests"
                type="number"
                min="1"
                max="10"
                required
                @change="handleScheduleOrGuestChange"
                class="mt-1.5 w-full rounded-lg border border-cream-300 bg-cream-50/40 px-3.5 py-2.5 text-sm text-stone-800 outline-none focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
              />
            </div>

            <!-- Table Selection -->
            <div>
              <label for="res-table" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                Select Table *
              </label>
              <select
                id="res-table"
                v-model="form.tableNumber"
                required
                class="mt-1.5 w-full rounded-lg border border-cream-300 bg-cream-50/40 px-3.5 py-2.5 text-sm text-stone-800 outline-none focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
              >
                <option
                  v-for="t in tableOptions"
                  :key="t.number"
                  :value="t.number"
                  :disabled="t.disabled"
                >
                  {{ t.number }} · {{ t.zone }} ({{ t.capacity }} seats)
                  {{ t.reserved ? '— Reserved' : t.tooSmall ? '— Too small' : '— Available' }}
                </option>
              </select>
            </div>

            <!-- Special Requests -->
            <div class="sm:col-span-2">
              <label for="res-notes" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                Special Requests (Optional)
              </label>
              <textarea
                id="res-notes"
                v-model="form.specialRequests"
                rows="3"
                placeholder="Allergies, high chair, anniversary celebration, or seating preference..."
                class="mt-1.5 w-full rounded-lg border border-cream-300 bg-cream-50/40 px-3.5 py-2.5 text-sm text-stone-800 outline-none focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
              ></textarea>
            </div>
          </div>

          <!-- Conditional Error / Success Messages using v-if / v-else-if -->
          <div
            v-if="errorMessage"
            role="alert"
            class="mt-5 flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
          >
            <AlertCircle :size="18" class="mt-0.5 shrink-0" />
            <span>{{ errorMessage }}</span>
          </div>

          <div
            v-else-if="successMessage"
            role="status"
            class="mt-5 flex flex-col gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="flex items-start gap-2.5">
              <CheckCircle2 :size="18" class="mt-0.5 shrink-0 text-emerald-700" />
              <span>{{ successMessage }}</span>
            </div>
            <RouterLink
              to="/manage"
              class="shrink-0 text-xs font-semibold underline hover:text-emerald-700"
            >
              View in Reservations →
            </RouterLink>
          </div>

          <!-- Form Actions -->
          <div class="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-cream-200 pt-5">
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-lg border border-cream-300 bg-cream-50 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-cream-100"
              @click="resetForm(true)"
            >
              <RotateCcw :size="15" />
              {{ editingId ? 'Cancel Edit' : 'Clear Form' }}
            </button>
            <button
              type="submit"
              class="inline-flex items-center gap-2 rounded-lg bg-forest-900 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-forest-800"
            >
              <CalendarCheck :size="16" />
              {{ editingId ? 'Save Changes' : 'Confirm Reservation' }}
            </button>
          </div>
        </form>
      </section>

      <!-- Booking Summary Sidebar -->
      <aside class="space-y-5 lg:col-span-4">
        <div class="overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-xs">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80"
            alt="Plated dish at Olive & Ember"
            class="h-44 w-full object-cover"
          />
          <div class="p-6">
            <h2 class="font-serif text-xl font-bold text-forest-900">Booking Summary</h2>
            <dl class="mt-4 space-y-3 text-sm">
              <div class="flex items-center justify-between border-b border-cream-100 pb-2">
                <dt class="text-stone-500">Date &amp; Time</dt>
                <dd class="font-semibold text-forest-900">{{ form.date }} · {{ form.time }}</dd>
              </div>
              <div class="flex items-center justify-between border-b border-cream-100 pb-2">
                <dt class="flex items-center gap-1.5 text-stone-500">
                  <Users :size="14" /> Party Size
                </dt>
                <dd class="font-semibold text-forest-900">{{ form.guests }} Guests</dd>
              </div>
              <div v-if="selectedTableInfo" class="flex items-center justify-between">
                <dt class="text-stone-500">Selected Table</dt>
                <dd class="font-semibold text-forest-900">
                  {{ selectedTableInfo.number }} ({{ selectedTableInfo.zone }})
                </dd>
              </div>
            </dl>

            <div class="mt-5 flex items-start gap-2.5 rounded-lg bg-cream-100 p-3.5 text-xs leading-relaxed text-stone-600">
              <Info :size="16" class="mt-0.5 shrink-0 text-gold-600" />
              <span>
                Tables are held for 15 minutes past the reservation time. Double-booking the same
                table and time slot is automatically prevented.
              </span>
            </div>
          </div>
        </div>

        <div class="rounded-2xl border border-cream-200 bg-forest-900 p-6 text-cream-100">
          <div class="flex items-center gap-2 text-gold-400">
            <Clock :size="16" />
            <span class="text-xs font-semibold uppercase tracking-wider">Dining Hours</span>
          </div>
          <p class="mt-2 text-sm text-cream-100/90">
            Lunch: 11:30 AM – 2:30 PM<br />
            Dinner: 5:30 PM – 10:30 PM
          </p>
        </div>
      </aside>
    </div>
  </div>
</template>
