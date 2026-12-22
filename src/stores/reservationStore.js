import { ref, computed } from 'vue'

const STORAGE_KEYS = {
  RESERVATIONS: 'olive_ember_reservations_v1',
  FEEDBACK: 'olive_ember_feedback_v1',
  MESSAGES: 'olive_ember_messages_v1',
  BLOCKED_TABLES: 'olive_ember_blocked_tables_v1',
}

export const RESTAURANT_AREAS = ['Main Dining', 'VIP Room', 'Event Hall']

export const TIME_SLOTS = [
  '11:30',
  '12:30',
  '13:30',
  '17:30',
  '18:30',
  '19:30',
  '20:30',
  '21:30',
]

export const RESERVATION_STATUSES = [
  'Confirmed',
  'Pending',
  'Seated',
  'Completed',
  'Cancelled',
]

export const RESTAURANT_TABLES = [
  { number: 'T1', name: 'Window Alcove 1', capacity: 2, zone: 'Window', area: 'Main Dining', shape: 'round', description: 'Intimate corner table overlooking the courtyard.' },
  { number: 'T2', name: 'Window Alcove 2', capacity: 2, zone: 'Window', area: 'Main Dining', shape: 'round', description: 'Bright two-top with warm evening candlelight.' },
  { number: 'T3', name: 'Main Hall 3', capacity: 4, zone: 'Main Dining', area: 'Main Dining', shape: 'square', description: 'Classic oak dining table near the open hearth.' },
  { number: 'T4', name: 'Main Hall 4', capacity: 4, zone: 'Main Dining', area: 'Main Dining', shape: 'square', description: 'Central dining table ideal for family or friends.' },
  { number: 'T7', name: 'Main Hall 7', capacity: 6, zone: 'Main Dining', area: 'Main Dining', shape: 'rectangle', description: 'Generous booth-style seating in the main hall.' },
  { number: 'T9', name: "Chef's Counter 9", capacity: 2, zone: "Chef's Counter", area: 'Main Dining', shape: 'round', description: 'Front-row seats facing our wood-fired kitchen.' },
  { number: 'T5', name: 'Garden Patio 5', capacity: 4, zone: 'Garden Patio', area: 'VIP Room', shape: 'square', description: 'Breezy terrace seating surrounded by olive trees.' },
  { number: 'T6', name: 'Garden Patio 6', capacity: 6, zone: 'Garden Patio', area: 'VIP Room', shape: 'rectangle', description: 'Spacious outdoor table under string lights.' },
  { number: 'T8', name: 'Private Alcove 8', capacity: 8, zone: 'Private Alcove', area: 'VIP Room', shape: 'rectangle', description: 'Semi-private dining area for celebrations.' },
  { number: 'T11', name: 'Velvet Lounge 11', capacity: 4, zone: 'VIP Lounge', area: 'VIP Room', shape: 'round', description: 'Cozy round VIP table with sommelier service.' },
  { number: 'T10', name: 'Grand Table 10', capacity: 10, zone: 'Private Dining', area: 'Event Hall', shape: 'rectangle', description: 'Full private dining room for group banquets.' },
  { number: 'T12', name: 'Banquet Round 12', capacity: 6, zone: 'Event Hall', area: 'Event Hall', shape: 'round', description: 'Circular banquet table for group gatherings.' },
  { number: 'T13', name: 'Banquet Round 13', capacity: 6, zone: 'Event Hall', area: 'Event Hall', shape: 'round', description: 'Circular banquet table near the stage.' },
  { number: 'T14', name: 'Terrace Long 14', capacity: 8, zone: 'Event Hall', area: 'Event Hall', shape: 'rectangle', description: 'Long communal table for private events.' },
]

export function getTodayISO() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getOffsetDateISO(offsetDays) {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function createSampleReservations() {
  const today = getTodayISO()
  const tomorrow = getOffsetDateISO(1)
  const dayAfter = getOffsetDateISO(2)

  return [
    {
      id: 'RES-1001',
      name: 'Sophia Chen',
      email: 'sophia.chen@example.com',
      phone: '+855 12 482 910',
      date: today,
      time: '18:30',
      guests: 2,
      tableNumber: 'T1',
      specialRequests: 'Window seat for an anniversary dinner.',
      status: 'Confirmed',
      createdAt: new Date(Date.now() - 3600 * 1000 * 5).toISOString(),
    },
    {
      id: 'RES-1002',
      name: 'Marcus Vance',
      email: 'marcus.vance@example.com',
      phone: '+855 17 903 221',
      date: today,
      time: '19:30',
      guests: 4,
      tableNumber: 'T3',
      specialRequests: 'One guest has a nut allergy.',
      status: 'Seated',
      createdAt: new Date(Date.now() - 3600 * 1000 * 3).toISOString(),
    },
    {
      id: 'RES-1003',
      name: 'Elena Rostova',
      email: 'elena.r@example.com',
      phone: '+855 92 714 550',
      date: today,
      time: '20:30',
      guests: 6,
      tableNumber: 'T6',
      specialRequests: 'Celebrating a birthday; dessert candle requested.',
      status: 'Pending',
      createdAt: new Date(Date.now() - 3600 * 1000 * 2).toISOString(),
    },
    {
      id: 'RES-1004',
      name: 'David Kim',
      email: 'david.kim@example.com',
      phone: '+855 15 330 884',
      date: tomorrow,
      time: '18:30',
      guests: 4,
      tableNumber: 'T5',
      specialRequests: 'Prefer quiet patio corner.',
      status: 'Confirmed',
      createdAt: new Date(Date.now() - 3600 * 1000 * 1).toISOString(),
    },
    {
      id: 'RES-1005',
      name: 'Amara Patel',
      email: 'amara.patel@example.com',
      phone: '+855 89 612 045',
      date: dayAfter,
      time: '19:30',
      guests: 8,
      tableNumber: 'T8',
      specialRequests: 'Vegetarian tasting menu for 2 guests.',
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    },
  ]
}

function createSampleFeedback() {
  return [
    {
      id: 'FB-201',
      name: 'Claire Beaumont',
      rating: 5,
      comment: 'The wood-fired sea bass and warm sourdough were unforgettable. Attentive service from start to finish.',
      date: getTodayISO(),
    },
    {
      id: 'FB-202',
      name: 'Liam Thorne',
      rating: 5,
      comment: 'Booked the garden patio for our anniversary. The lighting, pacing of courses, and olive oil cake were 10/10.',
      date: getOffsetDateISO(-1),
    },
    {
      id: 'FB-203',
      name: 'Nadia Al-Mansoor',
      rating: 4,
      comment: 'Lovely atmosphere and very smooth online table booking. Would love more mocktail options on the evening menu.',
      date: getOffsetDateISO(-2),
    },
  ]
}

function createSampleMessages() {
  return [
    {
      id: 'MSG-301',
      name: 'Daniel Brooks',
      email: 'daniel.brooks@example.com',
      subject: 'Private Dining Inquiry for 10 Guests',
      message: 'Hello, we would like to inquire about booking Grand Table 10 for a graduation dinner next Friday evening.',
      date: getTodayISO(),
    },
  ]
}

function loadOrSeed(key, seedFactory) {
  try {
    const raw = localStorage.getItem(key)
    if (raw !== null) {
      return JSON.parse(raw)
    }
    const seeded = seedFactory()
    localStorage.setItem(key, JSON.stringify(seeded))
    return seeded
  } catch {
    return seedFactory()
  }
}

const reservations = ref(loadOrSeed(STORAGE_KEYS.RESERVATIONS, createSampleReservations))
const feedbackList = ref(loadOrSeed(STORAGE_KEYS.FEEDBACK, createSampleFeedback))
const contactMessages = ref(loadOrSeed(STORAGE_KEYS.MESSAGES, createSampleMessages))
const blockedTables = ref(loadOrSeed(STORAGE_KEYS.BLOCKED_TABLES, () => ({})))

function saveReservations() {
  localStorage.setItem(STORAGE_KEYS.RESERVATIONS, JSON.stringify(reservations.value))
}

function saveFeedback() {
  localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify(feedbackList.value))
}

function saveMessages() {
  localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(contactMessages.value))
}

function saveBlockedTables() {
  localStorage.setItem(STORAGE_KEYS.BLOCKED_TABLES, JSON.stringify(blockedTables.value))
}

export function useReservationStore() {
  const tables = ref(RESTAURANT_TABLES)

  const totalReservations = computed(() => reservations.value.length)

  const todayReservations = computed(() => {
    const today = getTodayISO()
    return reservations.value.filter((r) => r.date === today)
  })

  const activeTodayReservationsCount = computed(() => {
    return todayReservations.value.filter((r) => r.status !== 'Cancelled').length
  })

  const reservedTablesTodayCount = computed(() => {
    const today = getTodayISO()
    const reservedSet = new Set(
      reservations.value
        .filter((r) => r.date === today && r.status !== 'Cancelled')
        .map((r) => r.tableNumber)
    )
    return reservedSet.size
  })

  const availableTablesTodayCount = computed(() => {
    return Math.max(0, tables.value.length - reservedTablesTodayCount.value)
  })

  const recentReservations = computed(() => {
    return [...reservations.value]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)
  })

  const averageRating = computed(() => {
    if (feedbackList.value.length === 0) return '0.0'
    const sum = feedbackList.value.reduce((acc, item) => acc + Number(item.rating), 0)
    return (sum / feedbackList.value.length).toFixed(1)
  })

  function isTableBlocked(tableNumber, date) {
    const list = blockedTables.value[date]
    return Array.isArray(list) && list.includes(tableNumber)
  }

  function setTableBlocked(tableNumber, date, blocked) {
    const current = Array.isArray(blockedTables.value[date]) ? [...blockedTables.value[date]] : []
    if (blocked) {
      if (!current.includes(tableNumber)) {
        current.push(tableNumber)
      }
      blockedTables.value = { ...blockedTables.value, [date]: current }
    } else {
      const next = current.filter((t) => t !== tableNumber)
      const updated = { ...blockedTables.value }
      if (next.length > 0) {
        updated[date] = next
      } else {
        delete updated[date]
      }
      blockedTables.value = updated
    }
    saveBlockedTables()
  }

  function toggleBlockTable(tableNumber, date) {
    setTableBlocked(tableNumber, date, !isTableBlocked(tableNumber, date))
  }

  function getTableReservation(tableNumber, date, time = null) {
    const priority = { Seated: 3, Confirmed: 2, Pending: 1 }
    const matching = reservations.value.filter(
      (r) =>
        r.tableNumber === tableNumber &&
        r.date === date &&
        (!time || r.time === time) &&
        r.status !== 'Cancelled' &&
        r.status !== 'Completed'
    )
    if (matching.length === 0) return null
    return [...matching].sort((a, b) => (priority[b.status] || 0) - (priority[a.status] || 0))[0]
  }

  function getTableFloorStatus(tableNumber, date, time = null) {
    if (isTableBlocked(tableNumber, date)) return 'Blocked'
    const res = getTableReservation(tableNumber, date, time)
    if (!res) return 'Free'
    if (res.status === 'Seated') return 'Checked-in'
    if (res.status === 'Confirmed') return 'Confirmed'
    if (res.status === 'Pending') return 'Reservation'
    return 'Free'
  }

  function assignReservationToTable(reservationId, tableNumber) {
    const target = reservations.value.find((r) => r.id === reservationId)
    if (!target) return false
    target.tableNumber = tableNumber
    saveReservations()
    return true
  }

  function releaseTable(tableNumber, date, time = null) {
    const active = getTableReservation(tableNumber, date, time)
    if (active) {
      active.status = active.status === 'Seated' ? 'Completed' : 'Cancelled'
      saveReservations()
    }
    if (isTableBlocked(tableNumber, date)) {
      setTableBlocked(tableNumber, date, false)
    }
    return true
  }

  function isTableReserved(tableNumber, date, time, excludeId = null) {
    if (isTableBlocked(tableNumber, date)) return true
    return reservations.value.some(
      (r) =>
        r.id !== excludeId &&
        r.tableNumber === tableNumber &&
        r.date === date &&
        r.time === time &&
        r.status !== 'Cancelled' &&
        r.status !== 'Completed'
    )
  }

  function getReservationById(id) {
    return reservations.value.find((r) => r.id === id) || null
  }

  function generateReservationId() {
    const existingNumbers = reservations.value
      .map((r) => parseInt(String(r.id).replace('RES-', ''), 10))
      .filter((n) => !Number.isNaN(n))
    const nextNum = existingNumbers.length > 0 ? Math.max(...existingNumbers) + 1 : 1001
    return `RES-${nextNum}`
  }

  function addReservation(payload) {
    const newReservation = {
      id: generateReservationId(),
      name: payload.name.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      date: payload.date,
      time: payload.time,
      guests: Number(payload.guests),
      tableNumber: payload.tableNumber,
      specialRequests: (payload.specialRequests || '').trim(),
      status: payload.status || 'Confirmed',
      createdAt: new Date().toISOString(),
    }
    reservations.value.unshift(newReservation)
    saveReservations()
    return newReservation
  }

  function updateReservation(id, payload) {
    const index = reservations.value.findIndex((r) => r.id === id)
    if (index === -1) return null
    const updated = {
      ...reservations.value[index],
      name: payload.name.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      date: payload.date,
      time: payload.time,
      guests: Number(payload.guests),
      tableNumber: payload.tableNumber,
      specialRequests: (payload.specialRequests || '').trim(),
      status: payload.status || reservations.value[index].status,
    }
    reservations.value[index] = updated
    saveReservations()
    return updated
  }

  function updateReservationStatus(id, newStatus) {
    const target = reservations.value.find((r) => r.id === id)
    if (!target) return false
    target.status = newStatus
    saveReservations()
    return true
  }

  function deleteReservation(id) {
    reservations.value = reservations.value.filter((r) => r.id !== id)
    saveReservations()
  }

  function addFeedback(payload) {
    const entry = {
      id: `FB-${Date.now().toString().slice(-4)}`,
      name: payload.name.trim(),
      rating: Number(payload.rating),
      comment: payload.comment.trim(),
      date: getTodayISO(),
    }
    feedbackList.value.unshift(entry)
    saveFeedback()
    return entry
  }

  function deleteFeedback(id) {
    feedbackList.value = feedbackList.value.filter((f) => f.id !== id)
    saveFeedback()
  }

  function addContactMessage(payload) {
    const entry = {
      id: `MSG-${Date.now().toString().slice(-4)}`,
      name: payload.name.trim(),
      email: payload.email.trim(),
      subject: payload.subject.trim(),
      message: payload.message.trim(),
      date: getTodayISO(),
    }
    contactMessages.value.unshift(entry)
    saveMessages()
    return entry
  }

  function deleteContactMessage(id) {
    contactMessages.value = contactMessages.value.filter((m) => m.id !== id)
    saveMessages()
  }

  function resetDemoData() {
    reservations.value = createSampleReservations()
    feedbackList.value = createSampleFeedback()
    contactMessages.value = createSampleMessages()
    blockedTables.value = {}
    saveReservations()
    saveFeedback()
    saveMessages()
    saveBlockedTables()
  }

  return {
    tables,
    reservations,
    feedbackList,
    contactMessages,
    blockedTables,
    totalReservations,
    todayReservations,
    activeTodayReservationsCount,
    reservedTablesTodayCount,
    availableTablesTodayCount,
    recentReservations,
    averageRating,
    isTableBlocked,
    setTableBlocked,
    toggleBlockTable,
    getTableReservation,
    getTableFloorStatus,
    assignReservationToTable,
    releaseTable,
    isTableReserved,
    getReservationById,
    addReservation,
    updateReservation,
    updateReservationStatus,
    deleteReservation,
    addFeedback,
    deleteFeedback,
    addContactMessage,
    deleteContactMessage,
    resetDemoData,
  }
}
