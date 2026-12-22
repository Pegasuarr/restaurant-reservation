<script setup>
import { RouterLink } from 'vue-router'
import { MapPin, Phone, Clock, Mail } from 'lucide-vue-next'
</script>

<template>
  <footer class="border-t border-cream-200 bg-forest-950 text-cream-200">
    <div class="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
      <div>
        <div class="flex items-center gap-2.5">
          <span
            class="flex h-8 w-8 items-center justify-center rounded-full border border-gold-400/60 font-serif text-base italic text-gold-400"
          >
            O
          </span>
          <span class="font-serif text-lg font-semibold text-white">Olive &amp; Ember</span>
        </div>
        <p class="mt-3 text-sm leading-relaxed text-cream-200/75">
          Seasonal wood-fired cuisine, curated local ingredients, and warm hospitality in the heart
          of the city.
        </p>
      </div>

      <div>
        <h3 class="text-xs font-semibold uppercase tracking-widest text-gold-400">Quick Links</h3>
        <ul class="mt-3 grid grid-cols-2 gap-2 text-sm">
          <li><RouterLink to="/" class="hover:text-white">Home</RouterLink></li>
          <li><RouterLink to="/tables" class="hover:text-white">Table Availability</RouterLink></li>
          <li><RouterLink to="/reserve" class="hover:text-white">Book a Table</RouterLink></li>
          <li><RouterLink to="/manage" class="hover:text-white">Manage Bookings</RouterLink></li>
          <li><RouterLink to="/dashboard" class="hover:text-white">Staff Dashboard</RouterLink></li>
          <li><RouterLink to="/contact" class="hover:text-white">Contact</RouterLink></li>
          <li><RouterLink to="/feedback" class="hover:text-white">Guest Feedback</RouterLink></li>
        </ul>
      </div>

      <div>
        <h3 class="text-xs font-semibold uppercase tracking-widest text-gold-400">Visit &amp; Hours</h3>
        <ul class="mt-3 space-y-2 text-sm text-cream-200/80">
          <li class="flex items-center gap-2">
            <MapPin :size="15" class="shrink-0 text-gold-400" />
            <span>12 Riverside Avenue, City Centre</span>
          </li>
          <li class="flex items-center gap-2">
            <Clock :size="15" class="shrink-0 text-gold-400" />
            <span>Daily: 11:30 AM – 10:30 PM</span>
          </li>
          <li class="flex items-center gap-2">
            <Phone :size="15" class="shrink-0 text-gold-400" />
            <span>+855 12 345 678</span>
          </li>
          <li class="flex items-center gap-2">
            <Mail :size="15" class="shrink-0 text-gold-400" />
            <span>reservations@oliveember.example</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-forest-800/80 px-4 py-4 text-center text-xs text-cream-200/60">
      © 2026 Olive &amp; Ember Restaurant · Web Development I Mini Project (Vue.js 3 + Tailwind CSS + LocalStorage)
    </div>
  </footer>
</template>
