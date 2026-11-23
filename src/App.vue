<script setup lang="ts">
import { Router } from '@lucide/vue';
import { RouterLink, RouterView } from 'vue-router';

</script>

<template>
  <!-- <div class="fixed flex h-screen w-full flex-col select-none">

    <img src="./assets/school.jpeg" alt="Background"
      class="fixed inset-0 h-full w-full object-cover blur-sm scale-110" />
    <div class="fixed inset-0 bg-black/55"></div>

    <img src="./assets/depedlogo-Photoroom.png" alt="depedlogo" class="absolute bottom-2 right-24 z-50 h-20 w-36" />
    <img src="./assets/Mandaue_City_Seal.png" alt="mandauelogo" class="absolute bottom-2 right-6 z-50 h-20 w-20" />

    <header class="relative z-20 flex shrink-0 items-center justify-center gap-2 pt-5 mb-8">
      <img src="./assets/division.png" alt="deped seal" class="h-20 w-20 object-contain" />
      <img src="./assets/mccnhslogo-Photoroom.png" alt="mccnhslogo" class="h-40 w-40 object-contain" />
      <img src="./assets/kagawaran.png" alt="school seal" class="h-18 w-18 object-contain" />
    </header>

    <main class="relative z-20 flex flex-1 flex-col items-center text-center ">
      <p class="mb-2 text-xs uppercase tracking-[0.5em] text-white">Welcome to</p>
      <h1 class="font-serif text-4xl font-bold leading-tight text-white drop-shadow-lg sm:text-5xl">
        Mandaue City Comprehensive<br />National High School
      </h1>
      <p class="mb-6 mt-3 text-base tracking-[0.2em] text-white/90">
        Online student enrollment system
      </p>
      <div class="flex gap-3">
        <RouterLink to="/login">
          <button class="cursor-pointer rounded-lg bg-white px-7 py-2.5 font-semibold text-blue-950 hover:bg-gray-200">
            Register Now
          </button>
        </RouterLink>
      </div>
    </main> -->
    
  <RouterView />
  <!-- </div> -->
</template>
