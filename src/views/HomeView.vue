<template>
  <div class="relative flex min-h-screen w-full flex-col select-none overflow-x-hidden">
    <img src="../assets/school.jpeg" alt="Background"
      class="fixed inset-0 h-full w-full object-cover blur-sm scale-110" />
    <div class="fixed inset-0 bg-black/55"></div>

    <img src="../assets/depedlogo-Photoroom.png" alt="depedlogo"
      class="fixed bottom-2 right-16 z-50 h-12 w-24 sm:right-24 sm:h-20 sm:w-36 object-contain" />
    <img src="../assets/Mandaue_City_Seal.png" alt="mandauelogo"
      class="fixed bottom-2 right-3 z-50 h-12 w-12 sm:right-6 sm:h-20 sm:w-20 object-contain" />

    <header class="relative flex shrink-0 items-center justify-center gap-2 mt-1 sm:mr-5">
      <img src="../assets/division.png" alt="deped seal"
        class="h-16 w-16 sm:h-24 sm:w-24 lg:h-35 lg:w-35 object-contain" />
      <img src="../assets/mccnhslogo-Photoroom.png" alt="mccnhslogo"
        class="h-28 w-28 sm:h-40 sm:w-40 lg:h-55 lg:w-55 object-contain" />
      <img src="../assets/kagawaran.png" alt="school seal"
        class="h-14 w-14 sm:h-22 sm:w-22 lg:h-31 lg:w-31 object-contain" />
    </header>

    <main class="relative z-20 flex flex-1 flex-col items-center text-center justify-center mb-24 px-4">
      <p class="mb-2 text-sm sm:text-md uppercase tracking-[0.3em] sm:tracking-[0.5em] text-white">
        Welcome to
      </p>
      <h1
        class="font-serif text-3xl font-bold leading-tight text-white drop-shadow-lg sm:text-5xl lg:text-7xl">
        Mandaue City Comprehensive<br />National High School
      </h1>
      <p class="mb-6 mt-3 text-sm sm:text-base tracking-widest sm:tracking-[0.2em] text-white/90">
        Online student enrollment system
      </p>
      <div class="flex gap-3">
        <RouterLink to="/register"
          class="cursor-pointer rounded-lg bg-white border border-blue-950 px-7 py-2.5 font-semibold text-blue-950 hover:bg-gray-200">
          Get Started
        </RouterLink>
      </div>
    </main>
  </div>
</template>


<script setup lang="ts">
import { ref } from 'vue'
</script>
