<template>
  <div
    class="overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-amber-400 [&::-webkit-scrollbar-track]:bg-blue-950">

    <div class=" flex h-screen w-full flex-col select-none">
      <img src="../assets/school.jpeg" alt="Background"
        class="fixed inset-0 h-full w-full object-cover blur-sm scale-110" />
      <div class="fixed inset-0 bg-black/55"></div>

      <header class="relative z-20 flex shrink-0 items-center justify-center gap-2 pt-5 mb-8">
        <img src="../assets/mccnhslogo-Photoroom.png" alt="mccnhslogo" class="h-40 w-40 object-contain" />
        <div>
          <h1 class="font-serif text-8xl text-black">ComEs</h1>
          <p class="font-serif text-2xl">MCCNHS Enrollment System</p>
        </div>
      </header>

      <main class="relative flex-grid flex-1 items-start">
        <div class="flex flex-1 items-center justify-center">
          <Card class="w-5xl h-100 rounded-lg shadow-lg bg-blue-200/50 m-10">
            <CardHeader>
              <CardContent>
                <CardTitle class="font-serif text-4xl">Requirements</CardTitle>
              </CardContent>
            </CardHeader>
          </Card>

        </div>

      </main>

    </div>
  </div>

</template>


<script setup lang="ts">
import { ref } from 'vue'
import {
  Card,
  CardHeader,
  CardContent
} from '@/components/ui/card'
import CardTitle from '@/components/ui/card/CardTitle.vue';

</script>