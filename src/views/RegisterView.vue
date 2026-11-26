<template>
  <div class="h-screen overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden">


    <div class="flex min-h-screen w-full flex-col select-none">
      <img src="../assets/school.jpeg" alt="Background"
        class="fixed inset-0 h-full w-full object-cover blur-sm scale-110" />
      <div class="fixed inset-0 bg-black/55"></div>

      <header class="relative z-20 flex shrink-0 items-center justify-center gap-2 pt-5 mb-8">
        <img src="../assets/division.png" alt="deped seal" class="h-14 w-14 sm:h-20 sm:w-20 object-contain" />
        <img src="../assets/mccnhslogo-Photoroom.png" alt="mccnhslogo"
          class="h-28 w-28 sm:h-40 sm:w-40 object-contain" />
        <img src="../assets/kagawaran.png" alt="school seal" class="h-12 w-12 sm:h-18 sm:w-18 object-contain" />
      </header>

      <main class="relative flex-grid flex-1 items-start">
        <div class="flex flex-1 items-center justify-center">
          <Card class="w-full max-w-xl min-h-160 rounded-lg shadow-lg bg-blue-200/50 m-4 sm:m-10">
            <CardHeader>

              <CardContent>
                <div class="grid grid-cols-1 sm:grid-cols-3 items-center">


                  <div class="flex items-center flex-col text-center sm:mr-10 mb-4 sm:mb-0">
                    <CardTitle class="text-4xl font-['Bevan'] tracking-wide">ComEs</CardTitle>
                    <p class="font-serif text-[15px] text-black">
                      No Long wait, No Sunburn Fate—<br />
                      Register Online Before It's Late!
                    </p>
                  </div>


                  <div class="sm:col-span-2 flex flex-col gap-4 sm:ml-auto justify-center">
                    <div class="w-4/4 rounded-lg border border-gray-200 p-4 min-h-47">
                      <p class="text-[15px] mb-3 font-serif">For New Enrollees, click the Register button below</p>
                      <div class="flex gap-3">
                        <button @click="goDialog"
                          class="cursor-pointer rounded-lg bg-white/80 px-7 py-2.5 font-semibold text-blue-950 hover:bg-gray-300 w-full text-center font-serif">
                          Register
                        </button>

                        <div v-if="showDialog" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                          <div>
                            <Dialog v-model:open="showDialog">
                              <DialogContent class="sm:max-w-106.25">
                                <div class="text-center p-3 flex flex-col gap-2">
                                  <DialogTitle class="font-serif text-[20px]">Select a Track</DialogTitle>
                                  <DialogDescription class="font-serif text-[15px]">
                                    Please select a Grade Level, Track, Status, and School Year
                                  </DialogDescription>
                                </div>

                                <form class="flex flex-col gap-3" @submit.prevent="proceed">
                                  <div class="grid grid-cols-1 sm:grid-cols-3 items-start">
                                    <Label class="font-serif text-[15px] pt-2">Grade Level</Label>
                                    <div class="sm:col-span-2">
                                      <Select v-model="gradeLevel" @update:model-value="errorSelect.gradeLevel = ''">
                                        <SelectTrigger class="w-full">
                                          <SelectValue placeholder="Select a grade level" />
                                        </SelectTrigger>
                                        <SelectContent class="font-serif text-[15px]">
                                          <SelectItem value="11">11</SelectItem>
                                          <SelectItem value="12">12</SelectItem>
                                        </SelectContent>
                                      </Select>
                                      <p v-if="errorSelect.gradeLevel" class="mt-1 text-xs text-red-900">{{
                                        errorSelect.gradeLevel }}</p>
                                    </div>
                                  </div>


                                  <div class="grid grid-cols-1 sm:grid-cols-3 items-start">
                                    <Label class="font-serif text-[15px] pt-2">Strand</Label>
                                    <div class="sm:col-span-2">
                                      <Select v-model="track" @update:model-value="errorSelect.track = ''">
                                        <SelectTrigger class="w-full">
                                          <SelectValue placeholder="Select a strand" />
                                        </SelectTrigger>
                                        <SelectContent class="font-serif text-[15px]">
                                          <SelectItem value="stem">STEM</SelectItem>
                                          <SelectItem value="be/abm">BE/ABM</SelectItem>
                                          <SelectItem value="assh">ASSH</SelectItem>
                                          <SelectItem value="techpro">TECHPRO</SelectItem>
                                        </SelectContent>
                                      </Select>
                                      <p v-if="errorSelect.track" class="mt-1 text-xs text-red-900">{{ errorSelect.track
                                      }}</p>
                                    </div>
                                  </div>


                                  <div class="grid grid-cols-1 sm:grid-cols-3 items-start">
                                    <Label class="font-serif text-[15px] pt-2">Status</Label>
                                    <div class="sm:col-span-2">
                                      <Select v-model="status" @update:model-value="errorSelect.status = ''">
                                        <SelectTrigger class="w-full">
                                          <SelectValue placeholder="Select a status" />
                                        </SelectTrigger>
                                        <SelectContent class="font-serif text-[15px]">
                                          <SelectItem value="transferee">Transferee</SelectItem>
                                          <SelectItem value="continuing">Continuing</SelectItem>
                                          <SelectItem value="balik-aral">Balik-Aral</SelectItem>
                                          <SelectItem value="alternative learning system (als)">Alternative Learning
                                            System (ALS)</SelectItem>
                                        </SelectContent>
                                      </Select>
                                      <p v-if="errorSelect.status" class="mt-1 text-xs text-red-900">{{
                                        errorSelect.status }}</p>
                                    </div>
                                  </div>

                                  <div class="grid grid-cols-1 sm:grid-cols-3 items-start">
                                    <Label for="schoolYear" class="font-serif text-[15px] pt-2">School Year</Label>
                                    <div class="sm:col-span-2">
                                      <Input id="schoolYear" v-model="schoolYear" placeholder="e.g. 2026-2027"
                                        class="w-full font-serif text-[15px]"
                                        @update:model-value="errorSelect.schoolYear = ''" />
                                      <p v-if="errorSelect.schoolYear" class="mt-1 text-xs text-red-900">{{
                                        errorSelect.schoolYear }}</p>
                                    </div>
                                  </div>

                                  <div class="flex justify-center">
                                    <button type="submit"
                                      class="cursor-pointer rounded-lg border border-gray-500 font-semibold text-black hover:bg-gray-200 font-serif m-2 h-8 w-25">
                                      Proceed
                                    </button>
                                  </div>
                                </form>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </div>

                      </div>
                      <p class="text-[15px] font-serif mt-3">The Register button is only enabled during enrollment
                        periods</p>
                    </div>

                    <div class="w-4/4 rounded-lg border border-gray-200 p-4 min-h-98 items-center justify-center">
                      <p class="text-[15px] font-serif mb-10">For students/applicants with existing account, login here
                      </p>


                      <div class="flex flex-col gap-2">
                        <label for="email" class="font-serif text-[15px]">Email Address</label>
                        <Input id="email" v-model="email" placeholder="Enter your email"
                          class="p-2 border border-gray-200 rounded-lg text-black" />
                        <p v-if="emailError" class="text-red-900 text-[13px]">{{ emailError }}</p>

                        <label for="password" class="text-[15px] font-serif">Password</label>
                        <Input id="password" v-model="password" type="password" placeholder="Enter your password"
                          class="p-2 border border-gray-200 rounded-lg" />
                        <p v-if="passwordError" class="text-red-900 text-[13px]">{{ passwordError }}</p>
                      </div>


                      <div class="flex justify-end p-2">
                        <RouterLink to="/forgot-password" class="text-[13px] text-blue-950 hover:underline">Forgot
                          Password?</RouterLink>
                      </div>

                      <div class="flex gap-3 h-10">
                        <button @click="login"
                          class="cursor-pointer rounded-lg bg-white/80 px-5 py-2 font-semibold text-blue-950 hover:bg-gray-300 font-serif">
                          Login
                        </button>

                        <RouterLink to="/"
                          class="cursor-pointer rounded-lg border border-blue-950 px-5 py-2 text-center font-semibold text-blue-950 hover:bg-gray-50/50 block font-serif">
                          Cancel</RouterLink>
                      </div>


                    </div>
                  </div>

                </div>
              </CardContent>
            </CardHeader>
          </Card>
        </div>

      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { Card } from '@/components/ui/card'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription
} from '@/components/ui/dialog'
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue
} from '@/components/ui/select'
import Label from '@/components/ui/label/Label.vue'

const router = useRouter()
const email = ref('')
const password = ref('')
const emailError = ref('')
const passwordError = ref('')
const showDialog = ref(false)
const track = ref('')
const status = ref('')
const gradeLevel = ref<string>()
const schoolYear = ref<string>()
const errorSelect = reactive({ gradeLevel: '', schoolYear: '', status: '', track: '' })

function login() {
  emailError.value = email.value.trim() === '' ? 'Please enter your email.' : ''
  passwordError.value = password.value.trim() === '' ? 'Please enter your password.' : ''

  if (emailError.value || passwordError.value) return

  router.push('/admission')
}

function goDialog() {
  showDialog.value = true
}

function validate(): boolean {
  errorSelect.gradeLevel = gradeLevel.value ? '' : 'Select a Grade Level'
  errorSelect.track = track.value ? '' : 'Select a track'
  errorSelect.status = status.value ? '' : 'Select a status'
  errorSelect.schoolYear = schoolYear.value ? '' : 'Input a School Year'

  return !errorSelect.gradeLevel && !errorSelect.track && !errorSelect.status && !errorSelect.schoolYear
}

function proceed() {
  if (!validate()) return
  router.push({
    path: '/admission',
    query: {
      grade: gradeLevel.value,
      track: track.value,
      status: status.value,
      schoolYear: schoolYear.value,
    },
  })
}
</script>