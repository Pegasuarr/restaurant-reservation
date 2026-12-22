<script setup>
import { ref, computed } from 'vue'
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Calendar,
  Clock,
  CheckCircle2,
  X,
} from 'lucide-vue-next'
import ReservationSidebar from '../components/ReservationSidebar.vue'
import RestaurantFloorPlan from '../components/RestaurantFloorPlan.vue'
import TableDetailPanel from '../components/TableDetailPanel.vue'
import AddGuestModal from '../components/AddGuestModal.vue'
import {
  useReservationStore,
  RESTAURANT_AREAS,
  TIME_SLOTS,
  getTodayISO,
} from '../stores/reservationStore'

const {
  tables,
  reservations,
  getTableReservation,
  getTableFloorStatus,
  updateReservationStatus,
  deleteReservation,
  toggleBlockTable,
  assignReservationToTable,
  releaseTable,
} = useReservationStore()

const selectedDate = ref(getTodayISO())
const selectedTime = ref('') // '' = All day view
const activeArea = ref(RESTAURANT_AREAS[0])
const selectedReservationId = ref(null)
const highlightedTableNumber = ref(null)

// Modals state
const detailModalOpen = ref(false)
const activeTable = ref(null)

const addGuestOpen = ref(false)
const addGuestInitialTable = ref('')
const editingReservation = ref(null)

const toastMessage = ref('')
let toastTimer = null

function showToast(msg) {
  toastMessage.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 3500)
}

// Date Navigation
function shiftDate(days) {
  const [y, m, d] = selectedDate.value.split('-').map(Number)
  const dateObj = new Date(y, m - 1, d)
  dateObj.setDate(dateObj.getDate() + days)
  const year = dateObj.getFullYear()
  const month = String(dateObj.getMonth() + 1).padStart(2, '0')
  const day = String(dateObj.getDate()).padStart(2, '0')
  selectedDate.value = `${year}-${month}-${day}`
  highlightedTableNumber.value = null
  selectedReservationId.value = null
}

function goToday() {
  selectedDate.value = getTodayISO()
}

const formattedDateLabel = computed(() => {
  const [y, m, d] = selectedDate.value.split('-').map(Number)
  const dateObj = new Date(y, m - 1, d)
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
})

const isToday = computed(() => selectedDate.value === getTodayISO())

// Reservations on selectedDate for assigning to free tables
const dateActiveReservations = computed(() => {
  return reservations.value.filter(
    (r) =>
      r.date === selectedDate.value &&
      r.status !== 'Cancelled' &&
      r.status !== 'Completed'
  )
})

// Active table modal computed state
const activeTableStatus = computed(() => {
  if (!activeTable.value) return 'Free'
  return getTableFloorStatus(
    activeTable.value.number,
    selectedDate.value,
    selectedTime.value || null
  )
})

const activeTableReservation = computed(() => {
  if (!activeTable.value) return null
  return getTableReservation(
    activeTable.value.number,
    selectedDate.value,
    selectedTime.value || null
  )
})

// Sidebar interactions
function handleSelectReservation(res) {
  selectedReservationId.value = res.id
  highlightedTableNumber.value = res.tableNumber
  const tableObj = tables.value.find((t) => t.number === res.tableNumber)
  if (tableObj) {
    activeArea.value = tableObj.area
    activeTable.value = tableObj
    detailModalOpen.value = true
  }
}

function handleSidebarCheckIn(res) {
  updateReservationStatus(res.id, 'Seated')
  showToast(`${res.name} checked in at Table ${res.tableNumber}.`)
}

function handleSidebarConfirm(res) {
  updateReservationStatus(res.id, 'Confirmed')
  showToast(`Reservation for ${res.name} confirmed.`)
}

function handleSidebarRelease(res) {
  updateReservationStatus(res.id, 'Completed')
  showToast(`Table ${res.tableNumber} released (${res.name} completed).`)
}

function handleSidebarEdit(res) {
  editingReservation.value = res
  addGuestInitialTable.value = ''
  addGuestOpen.value = true
}

function handleSidebarCancel(res) {
  updateReservationStatus(res.id, 'Cancelled')
  showToast(`Reservation for ${res.name} cancelled; Table ${res.tableNumber} is now free.`)
}

function handleSidebarDelete(res) {
  if (confirm(`Delete reservation ${res.id} for ${res.name}?`)) {
    deleteReservation(res.id)
    if (selectedReservationId.value === res.id) {
      selectedReservationId.value = null
      highlightedTableNumber.value = null
    }
    showToast(`Reservation ${res.id} deleted.`)
  }
}

// Floor plan interactions
function handleSelectTable(table) {
  activeTable.value = table
  highlightedTableNumber.value = table.number
  detailModalOpen.value = true
}

function handleModalCheckIn(res) {
  updateReservationStatus(res.id, 'Seated')
  showToast(`${res.name} checked in at Table ${res.tableNumber}.`)
}

function handleModalChangeStatus({ id, status }) {
  updateReservationStatus(id, status)
  showToast(`Reservation ${id} updated to ${status}.`)
}

function handleModalReleaseTable(table) {
  releaseTable(table.number, selectedDate.value, selectedTime.value || null)
  showToast(`Table ${table.number} has been released.`)
}

function handleModalToggleBlock(table) {
  toggleBlockTable(table.number, selectedDate.value)
  const nowBlocked = getTableFloorStatus(table.number, selectedDate.value) === 'Blocked'
  showToast(
    nowBlocked
      ? `Table ${table.number} blocked for ${selectedDate.value}.`
      : `Table ${table.number} unblocked.`
  )
}

function handleModalAssignReservation({ reservationId, tableNumber }) {
  assignReservationToTable(reservationId, tableNumber)
  showToast(`Reservation ${reservationId} assigned to Table ${tableNumber}.`)
}

function handleAddGuestOpen(table = null) {
  editingReservation.value = null
  addGuestInitialTable.value = table ? table.number : ''
  detailModalOpen.value = false
  addGuestOpen.value = true
}

function handleEditFromTableModal(res) {
  detailModalOpen.value = false
  editingReservation.value = res
  addGuestInitialTable.value = ''
  addGuestOpen.value = true
}

function handleGuestSaved({ mode, reservation }) {
  selectedDate.value = reservation.date
  const tableObj = tables.value.find((t) => t.number === reservation.tableNumber)
  if (tableObj) {
    activeArea.value = tableObj.area
  }
  highlightedTableNumber.value = reservation.tableNumber
  selectedReservationId.value = reservation.id
  showToast(
    mode === 'edit'
      ? `Updated reservation for ${reservation.name} (${reservation.tableNumber}).`
      : `Added ${reservation.name} at Table ${reservation.tableNumber} (${reservation.time}).`
  )
}
</script>

<template>
  <!-- Sage Green Outer Background -->
  <div class="min-h-[calc(100vh-4.5rem)] bg-[#c8d5c3] px-3 py-5 sm:px-6 sm:py-7 lg:px-8">
    <!-- Large Cream-Colored Dashboard Container -->
    <div class="mx-auto max-w-[1400px] overflow-hidden rounded-3xl border border-[#e3decb] bg-[#fcfbf7] shadow-xl">
      <!-- Toast Notification -->
      <div
        v-if="toastMessage"
        class="flex items-center justify-between border-b border-emerald-200 bg-emerald-50/90 px-6 py-2.5 text-xs font-medium text-emerald-900"
      >
        <div class="flex items-center gap-2">
          <CheckCircle2 :size="15" class="text-emerald-700" />
          <span>{{ toastMessage }}</span>
        </div>
        <button
          type="button"
          class="rounded p-0.5 text-emerald-700 hover:bg-emerald-100"
          @click="toastMessage = ''"
        >
          <X :size="14" />
        </button>
      </div>

      <!-- Two-Column Dashboard Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12">
        <!-- LEFT SIDEBAR -->
        <div class="lg:col-span-4 xl:col-span-3">
          <ReservationSidebar
            :reservations="reservations"
            :selected-date="selectedDate"
            :selected-reservation-id="selectedReservationId"
            @select-reservation="handleSelectReservation"
            @check-in="handleSidebarCheckIn"
            @confirm="handleSidebarConfirm"
            @release="handleSidebarRelease"
            @edit="handleSidebarEdit"
            @cancel="handleSidebarCancel"
            @delete="handleSidebarDelete"
          />
        </div>

        <!-- MAIN CONTENT -->
        <div class="flex flex-col gap-5 p-5 sm:p-7 lg:col-span-8 xl:col-span-9">
          <!-- Dashboard Header -->
          <header class="flex flex-col justify-between gap-4 border-b border-[#ebe6da] pb-5 xl:flex-row xl:items-center">
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                Olive &amp; Ember · Floor Operations
              </p>
              <h1 class="mt-0.5 font-serif text-2xl font-bold text-forest-950 sm:text-3xl">
                Table Reservation Dashboard
              </h1>
            </div>

            <!-- Date Navigation, Time Filter & Add Guest -->
            <div class="flex flex-wrap items-center gap-2.5">
              <!-- Date Navigation -->
              <div class="flex items-center rounded-2xl border border-[#e3decb] bg-white p-1 shadow-2xs">
                <button
                  type="button"
                  class="rounded-xl p-1.5 text-stone-600 transition-colors hover:bg-cream-100 hover:text-forest-950"
                  aria-label="Previous day"
                  @click="shiftDate(-1)"
                >
                  <ChevronLeft :size="16" />
                </button>

                <label class="relative flex cursor-pointer items-center gap-2 px-2.5 text-xs font-semibold text-forest-950">
                  <Calendar :size="14" class="text-forest-700" />
                  <span>{{ formattedDateLabel }}</span>
                  <input
                    v-model="selectedDate"
                    type="date"
                    class="absolute inset-0 cursor-pointer opacity-0"
                    aria-label="Select date"
                  />
                </label>

                <button
                  type="button"
                  class="rounded-xl p-1.5 text-stone-600 transition-colors hover:bg-cream-100 hover:text-forest-950"
                  aria-label="Next day"
                  @click="shiftDate(1)"
                >
                  <ChevronRight :size="16" />
                </button>
              </div>

              <button
                v-if="!isToday"
                type="button"
                class="rounded-xl border border-[#e3decb] bg-white px-3 py-2 text-xs font-semibold text-forest-800 hover:bg-cream-100"
                @click="goToday"
              >
                Today
              </button>

              <!-- Optional Time Slot Filter -->
              <div class="relative flex items-center rounded-2xl border border-[#e3decb] bg-white px-3 py-2 shadow-2xs">
                <Clock :size="14" class="mr-1.5 text-stone-400" />
                <select
                  v-model="selectedTime"
                  aria-label="Filter floor plan by time slot"
                  class="bg-transparent text-xs font-semibold text-stone-700 outline-none"
                >
                  <option value="">All Service Times</option>
                  <option v-for="slot in TIME_SLOTS" :key="slot" :value="slot">
                    {{ slot }}
                  </option>
                </select>
              </div>

              <!-- Add Guest Button -->
              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-2xl bg-forest-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-forest-800"
                @click="handleAddGuestOpen(null)"
              >
                <Plus :size="15" />
                Add Guest
              </button>
            </div>
          </header>

          <!-- Restaurant Area Tabs -->
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="inline-flex flex-wrap gap-1.5 rounded-2xl bg-[#efeae0] p-1">
              <button
                v-for="area in RESTAURANT_AREAS"
                :key="area"
                type="button"
                class="rounded-xl px-4 py-2 text-xs font-semibold transition-all"
                :class="
                  activeArea === area
                    ? 'bg-white text-forest-950 shadow-xs'
                    : 'text-stone-600 hover:text-forest-900'
                "
                @click="activeArea = area"
              >
                {{ area }}
              </button>
            </div>

            <p class="text-xs text-stone-500">
              Click any table to view guest details, check in, or manage availability.
            </p>
          </div>

          <!-- Interactive Restaurant Floor Plan -->
          <RestaurantFloorPlan
            :area="activeArea"
            :tables="tables"
            :selected-date="selectedDate"
            :selected-time="selectedTime"
            :highlighted-table-number="highlightedTableNumber"
            :get-table-status="getTableFloorStatus"
            :get-table-reservation="getTableReservation"
            @select-table="handleSelectTable"
          />
        </div>
      </div>
    </div>

    <!-- Table Detail Panel -->
    <TableDetailPanel
      :open="detailModalOpen"
      :table="activeTable"
      :status="activeTableStatus"
      :reservation="activeTableReservation"
      :selected-date="selectedDate"
      :assignable-reservations="dateActiveReservations"
      @close="detailModalOpen = false"
      @check-in="handleModalCheckIn"
      @change-status="handleModalChangeStatus"
      @release-table="handleModalReleaseTable"
      @toggle-block="handleModalToggleBlock"
      @assign-reservation="handleModalAssignReservation"
      @add-guest-to-table="handleAddGuestOpen"
      @edit-reservation="handleEditFromTableModal"
    />

    <!-- Add / Edit Guest Modal -->
    <AddGuestModal
      :open="addGuestOpen"
      :initial-date="selectedDate"
      :initial-table="addGuestInitialTable"
      :editing-reservation="editingReservation"
      @close="addGuestOpen = false"
      @saved="handleGuestSaved"
    />
  </div>
</template>
