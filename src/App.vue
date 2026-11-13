<template>
  <div class="absolute h-full  w-full overflow-hidden select-none">

    <img src="./assets/school.jpeg" alt="Background"
      class="absolute  inset-0 h-full w-full object-cover blur-sm scale=110" />
    <div class="absolute inset-0 bg-black/40"></div>

    <img src="./assets/depedlogo-Photoroom.png" alt="depedlogo"
    class="fixed bottom-2 right-25 z-50 w-35 h-20"/>

    <img  src="./assets/Mandaue_City_Seal.png" alt="mandauelogo"
    class="fixed bottom-2 right-6 z-50 w-20 h-20"/>

    <main class="select-none relative z-20 flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p class="mb-2 text-xs uppercase tracking-[0.5em] text-white">Welcome to</p>
      <h1 class="font-serif text-4xl font-bold leading-tight text-white drop-shadow-lg sm:text-5xl">
        Mandaue City Comprehensive<br />National High School
      </h1>
      <p class="mb-6 mt-3 text-base text-white/90 tracking-[0.2em]">Online student enrollment system</p>
      <div class="flex gap-3">
        <button class="rounded-lg bg-white px-7 py-2.5 font-semibold text-blue-950 hover:bg-gray-200 cursor-pointer">Register</button>
        <button
          class="rounded-lg border border-white px-7 py-2.5 font-semibold text-white hover:bg-white/10 cursor-pointer">Login</button>
      </div>
    </main>



  </div>

</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
</script>

