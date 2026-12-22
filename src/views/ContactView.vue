<script setup>
import { ref, computed } from 'vue'
import {
  Send,
  AlertCircle,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Trash2,
} from 'lucide-vue-next'
import { useReservationStore } from '../stores/reservationStore'

const { contactMessages, addContactMessage, deleteContactMessage } = useReservationStore()

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const errorMessage = ref('')
const successMessage = ref('')

const isEmailValid = computed(() => {
  if (!form.value.email) return true
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email.trim())
})

function clearMessages() {
  errorMessage.value = ''
  successMessage.value = ''
}

function validateContact() {
  if (
    !form.value.name.trim() ||
    !form.value.email.trim() ||
    !form.value.subject.trim() ||
    !form.value.message.trim()
  ) {
    errorMessage.value = 'Please fill in all required fields.'
    return false
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email.trim())) {
    errorMessage.value = 'Please enter a valid email address.'
    return false
  }
  return true
}

function handleSubmit() {
  clearMessages()
  if (!validateContact()) return

  addContactMessage(form.value)
  successMessage.value = 'Thank you! Your message has been sent to our hospitality team.'
  form.value = { name: '', email: '', subject: '', message: '' }
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-8">
      <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
        Get In Touch
      </p>
      <h1 class="mt-1 font-serif text-3xl font-bold text-forest-900 sm:text-4xl">
        Contact Olive &amp; Ember
      </h1>
      <p class="mt-2 text-sm text-stone-600">
        Have a question about private dining, dietary accommodations, or an upcoming event? Send us a message.
      </p>
    </div>

    <div class="grid gap-8 lg:grid-cols-12">
      <!-- Contact Form -->
      <section class="rounded-2xl border border-cream-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
        <h2 class="font-serif text-xl font-bold text-forest-900">Send a Message</h2>
        <form class="mt-5 space-y-4" @submit.prevent="handleSubmit" @input="clearMessages" novalidate>
          <div class="grid gap-4 sm:grid-cols-2">
            <div>
              <label for="c-name" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                Name *
              </label>
              <input
                id="c-name"
                v-model="form.name"
                type="text"
                required
                placeholder="Your full name"
                class="mt-1.5 w-full rounded-lg border border-cream-300 bg-cream-50/40 px-3.5 py-2.5 text-sm outline-none focus:border-forest-700 focus:bg-white"
              />
            </div>

            <div>
              <label for="c-email" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                Email *
              </label>
              <input
                id="c-email"
                v-model="form.email"
                type="email"
                required
                placeholder="you@example.com"
                class="mt-1.5 w-full rounded-lg border bg-cream-50/40 px-3.5 py-2.5 text-sm outline-none focus:bg-white"
                :class="isEmailValid ? 'border-cream-300 focus:border-forest-700' : 'border-rose-400'"
              />
            </div>
          </div>

          <div>
            <label for="c-subject" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              Subject *
            </label>
            <input
              id="c-subject"
              v-model="form.subject"
              type="text"
              required
              placeholder="e.g. Private Event Inquiry"
              class="mt-1.5 w-full rounded-lg border border-cream-300 bg-cream-50/40 px-3.5 py-2.5 text-sm outline-none focus:border-forest-700 focus:bg-white"
            />
          </div>

          <div>
            <label for="c-msg" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              Message *
            </label>
            <textarea
              id="c-msg"
              v-model="form.message"
              rows="5"
              required
              placeholder="Write your message here..."
              class="mt-1.5 w-full rounded-lg border border-cream-300 bg-cream-50/40 px-3.5 py-2.5 text-sm outline-none focus:border-forest-700 focus:bg-white"
            ></textarea>
          </div>

          <div
            v-if="errorMessage"
            role="alert"
            class="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
          >
            <AlertCircle :size="17" />
            <span>{{ errorMessage }}</span>
          </div>

          <div
            v-else-if="successMessage"
            role="status"
            class="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
          >
            <CheckCircle2 :size="17" class="text-emerald-700" />
            <span>{{ successMessage }}</span>
          </div>

          <div class="pt-2">
            <button
              type="submit"
              class="inline-flex items-center gap-2 rounded-lg bg-forest-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-forest-800"
            >
              <Send :size="15" />
              Send Message
            </button>
          </div>
        </form>
      </section>

      <!-- Restaurant Contact Info & Saved Messages -->
      <div class="space-y-6 lg:col-span-5">
        <section class="rounded-2xl border border-cream-200 bg-forest-900 p-6 text-cream-100">
          <h2 class="font-serif text-xl font-bold text-white">Restaurant Information</h2>
          <ul class="mt-4 space-y-3 text-sm">
            <li class="flex items-center gap-3">
              <MapPin :size="17" class="shrink-0 text-gold-400" />
              <span>12 Riverside Avenue, City Centre</span>
            </li>
            <li class="flex items-center gap-3">
              <Clock :size="17" class="shrink-0 text-gold-400" />
              <span>Open Daily · 11:30 AM – 10:30 PM</span>
            </li>
            <li class="flex items-center gap-3">
              <Phone :size="17" class="shrink-0 text-gold-400" />
              <span>+855 12 345 678</span>
            </li>
            <li class="flex items-center gap-3">
              <Mail :size="17" class="shrink-0 text-gold-400" />
              <span>reservations@oliveember.example</span>
            </li>
          </ul>
        </section>

        <section class="rounded-2xl border border-cream-200 bg-white p-6 shadow-xs">
          <h2 class="font-serif text-lg font-bold text-forest-900">
            Submitted Inquiries ({{ contactMessages.length }})
          </h2>
          <div v-if="contactMessages.length > 0" class="mt-4 divide-y divide-cream-100">
            <article v-for="msg in contactMessages" :key="msg.id" class="py-3.5 first:pt-0 last:pb-0">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <h3 class="text-sm font-semibold text-forest-900">{{ msg.subject }}</h3>
                  <p class="text-xs text-stone-500">{{ msg.name }} · {{ msg.email }} · {{ msg.date }}</p>
                </div>
                <button
                  type="button"
                  title="Delete message"
                  class="rounded p-1 text-stone-400 hover:bg-rose-50 hover:text-rose-600"
                  @click="deleteContactMessage(msg.id)"
                >
                  <Trash2 :size="14" />
                </button>
              </div>
              <p class="mt-2 text-sm leading-relaxed text-stone-600">{{ msg.message }}</p>
            </article>
          </div>
          <p v-else class="mt-3 text-sm text-stone-500">No messages submitted yet.</p>
        </section>
      </div>
    </div>
  </div>
</template>
