<script setup>
import { ref } from 'vue'
import { Star, AlertCircle, CheckCircle2, Trash2 } from 'lucide-vue-next'
import { useReservationStore } from '../stores/reservationStore'

const { feedbackList, averageRating, addFeedback, deleteFeedback } = useReservationStore()

const form = ref({
  name: '',
  rating: 5,
  comment: '',
})

const errorMessage = ref('')
const successMessage = ref('')

function clearMessages() {
  errorMessage.value = ''
  successMessage.value = ''
}

function handleSubmit() {
  clearMessages()

  if (!form.value.name.trim() || !form.value.comment.trim()) {
    errorMessage.value = 'Please enter your name and comments before submitting.'
    return
  }

  if (Number(form.value.rating) < 1 || Number(form.value.rating) > 5) {
    errorMessage.value = 'Please select a star rating between 1 and 5.'
    return
  }

  addFeedback(form.value)
  successMessage.value = 'Thank you for sharing your dining experience!'
  form.value = { name: '', rating: 5, comment: '' }
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          Guest Reviews
        </p>
        <h1 class="mt-1 font-serif text-3xl font-bold text-forest-900 sm:text-4xl">
          Guest Feedback
        </h1>
        <p class="mt-2 text-sm text-stone-600">
          Rate your dining experience and read reviews from fellow guests.
        </p>
      </div>

      <div class="rounded-xl border border-cream-200 bg-white px-5 py-3 shadow-xs">
        <p class="text-xs uppercase tracking-wider text-stone-500">Average Rating</p>
        <p class="font-serif text-2xl font-bold text-forest-900">
          {{ averageRating }} <span class="text-gold-500">★</span>
          <span class="font-sans text-xs font-normal text-stone-500">
            ({{ feedbackList.length }} reviews)
          </span>
        </p>
      </div>
    </div>

    <div class="grid gap-8 lg:grid-cols-12">
      <!-- Feedback Form -->
      <section class="rounded-2xl border border-cream-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
        <h2 class="font-serif text-xl font-bold text-forest-900">Leave a Review</h2>
        <form class="mt-5 space-y-4" @submit.prevent="handleSubmit" @input="clearMessages" novalidate>
          <div>
            <label for="fb-name" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              Customer Name *
            </label>
            <input
              id="fb-name"
              v-model="form.name"
              type="text"
              required
              placeholder="e.g. Claire Beaumont"
              class="mt-1.5 w-full rounded-lg border border-cream-300 bg-cream-50/40 px-3.5 py-2.5 text-sm outline-none focus:border-forest-700 focus:bg-white"
            />
          </div>

          <div>
            <span class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              Rating (1–5 Stars) *
            </span>
            <div class="mt-2 flex items-center gap-1.5">
              <button
                v-for="star in 5"
                :key="star"
                type="button"
                :aria-label="`Rate ${star} out of 5 stars`"
                class="rounded p-1 transition-colors"
                :class="star <= form.rating ? 'text-gold-500' : 'text-stone-300 hover:text-gold-400'"
                @click="form.rating = star"
              >
                <Star :size="26" fill="currentColor" />
              </button>
              <span class="ml-2 text-sm font-semibold text-forest-900">
                {{ form.rating }} / 5
              </span>
            </div>
          </div>

          <div>
            <label for="fb-comment" class="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              Comments *
            </label>
            <textarea
              id="fb-comment"
              v-model="form.comment"
              rows="4"
              required
              placeholder="Tell us about the food, atmosphere, and service..."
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

          <button
            type="submit"
            class="w-full rounded-lg bg-forest-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-800"
          >
            Submit Feedback
          </button>
        </form>
      </section>

      <!-- Submitted Feedback List -->
      <section class="space-y-4 lg:col-span-7">
        <h2 class="font-serif text-xl font-bold text-forest-900">
          Recent Guest Reviews
        </h2>

        <div v-if="feedbackList.length > 0" class="space-y-4">
          <article
            v-for="item in feedbackList"
            :key="item.id"
            class="rounded-2xl border border-cream-200 bg-white p-6 shadow-xs"
          >
            <div class="flex items-start justify-between gap-3">
              <div>
                <h3 class="font-semibold text-forest-900">{{ item.name }}</h3>
                <div class="mt-1 flex items-center gap-2">
                  <span class="text-sm tracking-wider text-gold-500">
                    {{ '★'.repeat(item.rating) }}{{ '☆'.repeat(5 - item.rating) }}
                  </span>
                  <span class="text-xs text-stone-400">{{ item.date }}</span>
                </div>
              </div>
              <button
                type="button"
                title="Delete feedback"
                class="rounded p-1.5 text-stone-400 hover:bg-rose-50 hover:text-rose-600"
                @click="deleteFeedback(item.id)"
              >
                <Trash2 :size="15" />
              </button>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-stone-600">
              {{ item.comment }}
            </p>
          </article>
        </div>

        <div v-else class="rounded-2xl border border-cream-200 bg-white p-10 text-center text-sm text-stone-500">
          No feedback submitted yet. Be the first to share your experience!
        </div>
      </section>
    </div>
  </div>
</template>
