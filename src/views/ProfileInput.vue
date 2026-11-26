<template>
  <div class="h-dvh overflow-y-auto [scrollbar-none] [&::-webkit-scrollbar]:hidden">

    <div class="relative flex min-h-dvh w-full flex-col select-none">
      <img src="../assets/school.jpeg" alt="Background"
        class="fixed inset-0 h-full w-full object-cover blur-sm scale-110" />
      <div class="fixed inset-0 bg-black/55"></div>

      <header
        class="relative z-20 flex shrink-0 flex-col items-center justify-center gap-2 px-4 pt-5 mb-6 sm:mb-8 text-center sm:flex-row sm:text-left">
        <img src="../assets/mccnhslogo-Photoroom.png" alt="mccnhslogo"
          class="h-20 w-20 sm:h-28 sm:w-28 lg:h-40 lg:w-40 object-contain" />
        <div>
          <h1 class="font-serif text-5xl sm:text-6xl lg:text-8xl text-white drop-shadow-lg">ComEs</h1>
          <p class="font-serif text-base sm:text-xl lg:text-2xl text-white/90">MCCNHS Enrollment System</p>
        </div>
      </header>


     

    </div>
  </div>
</template>


<script setup lang="ts">
</script>