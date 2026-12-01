<template>
  <div class="relative flex min-h-dvh w-full flex-col select-none overflow-x-hidden">
    <img src="../assets/school.jpeg" alt="Background"
      class="fixed inset-0 h-full w-full scale-110 object-cover blur-sm" />
    <div class="fixed inset-0 bg-black/55"></div>

    <img src="../assets/depedlogo-Photoroom.png" alt="depedlogo"
      class="fixed bottom-2 right-14 z-50 h-10 w-20 object-contain sm:right-24 sm:h-20 sm:w-36" />
    <img src="../assets/Mandaue_City_Seal.png" alt="mandauelogo"
      class="fixed bottom-2 right-3 z-50 h-10 w-10 object-contain sm:right-6 sm:h-20 sm:w-20" />

    <header class="relative z-20 mt-1 flex shrink-0 items-center justify-center gap-2 px-4 sm:mr-5">
      <img src="../assets/division.png" alt="deped seal"
        class="h-14 w-14 object-contain sm:h-24 sm:w-24 lg:h-35 lg:w-35" />
      <img src="../assets/mccnhslogo-Photoroom.png" alt="mccnhslogo"
        class="h-24 w-24 object-contain sm:h-40 sm:w-40 lg:h-55 lg:w-55" />
      <img src="../assets/kagawaran.png" alt="school seal"
        class="h-12 w-12 object-contain sm:h-22 sm:w-22 lg:h-31 lg:w-31" />
    </header>

    <main class="relative z-10 flex flex-1 items-start justify-center px-3 pb-20 pt-4 sm:items-center sm:px-6 sm:pb-28">
      <div class="flex w-full max-w-xl flex-col gap-4 lg:max-w-4xl">

        <Card class="w-full rounded-lg border border-white/60 bg-blue-200/50 p-3 shadow-lg backdrop-blur-md sm:p-5">
          <CardHeader class="px-2 sm:px-4">
            <CardTitle class="font-serif text-2xl font-bold sm:text-3xl">Document Submission</CardTitle>
            <CardDescription class="font-serif text-sm text-black sm:text-base">
              Upload a clear image of each required document.
            </CardDescription>
          </CardHeader>

          <CardContent class="px-2 font-serif sm:px-4">
            <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <FileUpload v-for="doc in documents" :key="doc.id" :id="doc.id" :label="doc.label"
                v-model="files[doc.id]" />
            </div>
          </CardContent>
        </Card>

        <div class="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <button type="button" @click="router.push('/profileentry')"
            class="w-full cursor-pointer rounded-lg border bg-white/80 px-5 py-2 font-serif font-semibold text-blue-950 hover:bg-gray-400 sm:w-44">
            Back
          </button>

          <button type="button" :disabled="!allUploaded" @click="submit"
            class="w-full cursor-pointer rounded-lg bg-white/80 px-5 py-2 font-serif font-semibold text-blue-950 enabled:hover:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-50 sm:w-44">
            Submit
          </button>
        </div>

      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import FileUpload from '@/components/ui/FileUpload.vue'
import { useRouter } from 'vue-router'

const router = useRouter()

function submit() {
  if (!allUploaded.value) return
 // later: send `files` to your backend here
  router.push('/')
}


const documents = [
    { id: 'psa', label: 'PSA Birth Certificate' },
    { id: 'sf9', label: "Learner's Report Card (SF 9)" },
    { id: 'photo', label: '2×2 Photo' },
    { id: 'goodMoral', label: 'Certificate of Good Moral Character' },
]

const files = reactive<Record<string, File | null>>({
    psa: null,
    sf9: null,
    photo: null,
    goodMoral: null,
})

const allUploaded = computed(() => documents.every((d) => files[d.id]))
</script>