<template>
  <main class="h-dvh overflow-y-auto scrollbar-none[&::-webkit-scrollbar]:hidden">

    <div class="relative flex min-h-dvh w-full flex-col items-center select-none">
      <img src="../assets/school.jpeg" alt="Background"
        class="fixed inset-0 h-full w-full object-cover blur-sm scale-110" />
      <div class="fixed inset-0 bg-black/55"></div>

      <header class="relative z-20 flex shrink-0 items-center justify-center gap-2 pt-5 mb-8">
        <img src="../assets/division.png" alt="deped seal" class="h-14 w-14 sm:h-20 sm:w-20 object-contain" />
        <img src="../assets/mccnhslogo-Photoroom.png" alt="mccnhslogo"
          class="h-28 w-28 sm:h-40 sm:w-40 object-contain" />
        <img src="../assets/kagawaran.png" alt="school seal" class="h-12 w-12 sm:h-18 sm:w-18 object-contain" />
      </header>

      <div class="relative z-10 w-full max-w-3xl px-3 py-2 sm:px-8">
        <Stepper :model-value="progress.current" class="flex w-full items-start gap-2">
          <StepperItem v-for="item in steps" :key="item.step" v-slot="{ state }" :step="item.step"
            class="relative flex w-full flex-col items-center justify-center">
            <StepperTrigger>
              <StepperIndicator :class="state === 'active' ? 'bg-blue-950 text-white ring-2 ring-white'
                : state === 'completed' ? 'bg-amber-400 text-blue-950'
                  : 'bg-muted'">
                <component :is="item.icon" class="h-4 w-4" />
              </StepperIndicator>
            </StepperTrigger>

            <StepperSeparator v-if="item.step !== steps[steps.length - 1]?.step"
              class="absolute left-[calc(50%+20px)] right-[calc(-50%+10px)] top-5 block h-0.5 shrink-0 rounded-full bg-white/30 group-data-[state=completed]:bg-amber-400" />

            <div class="mt-2 flex flex-col items-center text-center font-serif text-white">
              <StepperTitle class="text-sm font-semibold sm:text-base">{{ item.title }}</StepperTitle>
              <StepperDescription class="hidden text-xs text-white/80 sm:block">
                {{ item.description }}
              </StepperDescription>

              <p v-if="state === 'completed'" class="mt-1 text-[11px] font-semibold text-green-300">
                ✓ Done{{ progress.completed[item.step] ? ' · ' + formatDate(progress.completed[item.step]) : '' }}
              </p>
              <p v-else-if="state === 'active'"
                class="mt-1 flex items-center gap-1 text-[12px] font-semibold text-amber-300">
                <span class="h-2 w-2 animate-pulse rounded-full bg-amber-400"></span>Ongoing
              </p>
              <p v-else class="mt-1 text-[12px] text-white/60">Pending</p>
            </div>
          </StepperItem>
        </Stepper>
      </div>

      <div class="relative z-10 w-full max-w-3xl px-3 pb-8 sm:px-8">
        <Card class="mt-5 w-full rounded-lg bg-blue-200/50 shadow-lg">
          <CardHeader>
            <CardContent class="p-2 font-serif md:p-4">
              <CardTitle class="mb-4 text-2xl sm:text-3xl">Profile Verification</CardTitle>

              <form novalidate class="flex w-full flex-col gap-y-4" @submit.prevent="proceed">

                <div class="grid grid-cols-1 items-center gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
                  <Label for="familyName" class="font-serif text-base sm:text-right">Family Name:</Label>
                  <Input id="familyName" :model-value="form.familyName" maxlength="50" autocomplete="family-name"
                    @input="onInput($event, 'familyName', cleanName, capitalizeWords)"
                    class="h-9 rounded-lg border-0 bg-gray-200 p-2" placeholder="Enter family name" />
                  <p v-if="errorInput.familyName" class="text-xs text-red-900 sm:col-start-2">
                    {{ errorInput.familyName }}
                  </p>
                </div>

                <div class="grid grid-cols-1 items-center gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
                  <Label for="firstName" class="font-serif text-base sm:text-right">First Name:</Label>
                  <Input id="firstName" :model-value="form.firstName" maxlength="50" autocomplete="given-name"
                    @input="onInput($event, 'firstName', cleanName, capitalizeWords)"
                    class="h-9 rounded-lg border-0 bg-gray-200 p-2" placeholder="Enter first name" />
                  <p v-if="errorInput.firstName" class="text-xs text-red-900 sm:col-start-2">
                    {{ errorInput.firstName }}
                  </p>
                </div>

                <div class="grid grid-cols-1 items-center gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
                  <Label for="middleName" class="font-serif text-base sm:text-right">Middle Name:</Label>
                  <Input id="middleName" :model-value="form.middleName" :disabled="form.noMiddle" maxlength="50"
                    autocomplete="additional-name" @input="onInput($event, 'middleName', cleanName, capitalizeWords)"
                    class="h-9 rounded-lg border-0 bg-gray-200 p-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Enter middle name" />
                  <p v-if="errorInput.middleName" class="text-xs text-red-900 sm:col-start-2">
                    {{ errorInput.middleName }}
                  </p>
                  <label class="flex cursor-pointer items-center gap-2 font-serif text-xs text-gray-700 sm:col-start-2">
                    <input type="checkbox" v-model="form.noMiddle" class="h-4 w-4 cursor-pointer" />
                    I have no middle name
                  </label>
                </div>

                <div class="grid grid-cols-1 items-center gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
                  <Label for="suffix" class="font-serif text-base sm:text-right">Suffix:</Label>
                  <Input id="suffix" :model-value="form.suffix" :disabled="form.noSuffix" maxlength="5"
                    @input="onInput($event, 'suffix', cleanSuffix, capitalizeWords)"
                    class="h-9 rounded-lg border-0 bg-gray-200 p-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="e.g. Jr., Sr., III" />
                  <p v-if="errorInput.suffix" class="text-xs text-red-900 sm:col-start-2">
                    {{ errorInput.suffix }}
                  </p>
                  <label class="flex cursor-pointer items-center gap-2 font-serif text-xs text-gray-700 sm:col-start-2">
                    <input type="checkbox" v-model="form.noSuffix" class="h-4 w-4 cursor-pointer" />
                    I have no suffix (e.g., Jr., Sr., III)
                  </label>
                </div>

                <div class="grid grid-cols-1 items-center gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
                  <Label for="email" class="font-serif text-base sm:text-right">E-mail:</Label>
                  <Input id="email" type="email" :model-value="form.email" maxlength="100" autocomplete="email"
                    @input="onInput($event, 'email', cleanEmail)" class="h-9 rounded-lg border-0 bg-gray-200 p-2"
                    placeholder="testsample@gmail.com" />
                  <p v-if="errorInput.email" class="text-xs text-red-900 sm:col-start-2">
                    {{ errorInput.email }}
                  </p>
                </div>

                <div class="grid grid-cols-1 items-center gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
                  <Label for="contact" class="font-serif text-base sm:text-right">Contact Number:</Label>
                  <Input id="contact" type="tel" inputmode="numeric" :model-value="form.contact" maxlength="13"
                    autocomplete="tel" @input="onInput($event, 'contact', cleanContact)"
                    class="h-9 rounded-lg border-0 bg-gray-200 p-2" placeholder="09XX-XXX-XXXX" />
                  <p v-if="errorInput.contact" class="text-xs text-red-900 sm:col-start-2">
                    {{ errorInput.contact }}
                  </p>
                </div>

              </form>
            </CardContent>
          </CardHeader>
        </Card>

        <div class="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <button type="button" @click="router.push('/')"
            class="w-full cursor-pointer rounded-lg border bg-white/80 px-5 py-2 font-serif font-semibold text-blue-950 hover:bg-gray-400 sm:w-44">
            Cancel
          </button>

          <button type="button" @click="proceed"
            class="w-full cursor-pointer rounded-lg bg-white/80 px-5 py-2 font-serif font-semibold text-blue-950 hover:bg-gray-400 sm:w-44">
            Verify Profile
          </button>
        </div>


        <Dialog v-model:open="dialogShow">
          <DialogContent class=" sm:max-w-106.25">
            <div class="text-center p-3 flex flex-col gap-2">
              <DialogTitle class="font-serif text-[20px]">Are you sure you want to proceed?</DialogTitle>
              <DialogDescription class=" font-serif text-[15px]">Check any important details in your information input
              </DialogDescription>

              <div class=" mt-4 flex justify-end gap-3">
                <button type="button" @click="dialogShow = false"
                  class="cursor-pointer rounded-lg border border-blue-950 px-4 py-2 font-semibold hover:bg-gray-200">
                  Review
                </button>
                <button type="button" @click="confirm"
                  class="cursor-pointer rounded-lg bg-blue-950 px-4 py-2 font-semibold text-white hover:bg-blue-900">
                  Confirm
                </button>
              </div>
            </div>
          </DialogContent>

        </Dialog>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import { useRouter } from 'vue-router'
import { UserCheck, UserRoundPlus, FilePlus } from '@lucide/vue'
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from '@/components/ui/stepper'
import { useEnrollmentProgress } from '@/composables/newEnrollmentProgress'
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle
} from '@/components/ui/card'

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,

} from '@/components/ui/dialog'

const router = useRouter()
const { progress, formatDate } = useEnrollmentProgress()

const steps = [
  {
    step: 1,
    title: 'Profile Verification',
    description: 'Verifies and creates your portal account',
    icon: UserCheck,
  },
  {
    step: 2,
    title: 'Profile Input',
    description: 'Basic Student Information',
    icon: UserRoundPlus,
  },
  {
    step: 3,
    title: 'Document Submission',
    description: 'Submit required documents',
    icon: FilePlus,
  },
]

type TextField = 'familyName' | 'firstName' | 'middleName' | 'suffix' | 'email' | 'contact'

const form = reactive({
  familyName: '',
  firstName: '',
  middleName: '',
  suffix: '',
  email: '',
  contact: '',
  noMiddle: false,
  noSuffix: false,
})

const errorInput = reactive({
  familyName: '',
  firstName: '',
  middleName: '',
  suffix: '',
  email: '',
  contact: '',
})


const capitalizeWords = (v: string) =>
  v.replace(/(^|[\s'-])(\p{L})/gu, (_, sep: string, ch: string) => sep + ch.toUpperCase())

const cleanName = (v: string) =>
  v.replace(/[^\p{L}\s'.-]/gu, '')
    .replace(/^\s+/, '')
    .replace(/\s{2,}/g, ' ')

const cleanSuffix = (v: string) => {
  const t = v.replace(/[^a-zA-Z.\s]/g, '').replace(/^\s+/, '').replace(/\s{2,}/g, ' ')
  return /^[ivxlc]+\.?$/i.test(t.trim()) ? t.toUpperCase() : t
}

const cleanEmail = (v: string) => {
  const s = v.replace(/[^a-zA-Z0-9@._+-]/g, '').toLowerCase()
  const at = s.indexOf('@')
  return at === -1 ? s : s.slice(0, at + 1) + s.slice(at + 1).replace(/@/g, '')
}

const cleanContact = (v: string) => {
  const d = v.replace(/\D/g, '').slice(0, 11)
  return [d.slice(0, 4), d.slice(4, 7), d.slice(7, 11)].filter(Boolean).join('-')
}

function onInput(
  e: Event,
  field: TextField,
  clean: (v: string) => string,
  format?: (v: string) => string
) {
  const el = e.target as HTMLInputElement
  const raw = el.value
  let cleaned = clean(raw)
  if (format) cleaned = format(cleaned)

  if (raw !== cleaned) {
    const caret = el.selectionStart
    el.value = cleaned
    try {
      if (caret !== null) {
        const pos = Math.max(0, caret - (raw.length - cleaned.length))
        el.setSelectionRange(pos, pos)
      }
    } catch { }
  }
  form[field] = cleaned
  errorInput[field] = ''
}



watch(() => form.noMiddle, (checked) => {
  if (checked) { form.middleName = ''; errorInput.middleName = '' }
})

watch(() => form.noSuffix, (checked) => {
  if (checked) { form.suffix = ''; errorInput.suffix = '' }
})



function validate(): boolean {
  errorInput.familyName = form.familyName.trim() ? '' : 'Enter family name'
  errorInput.firstName = form.firstName.trim() ? '' : 'Enter first name'
  errorInput.middleName = form.noMiddle || form.middleName.trim() ? '' : 'Enter middle name or tick the box'
  errorInput.suffix = form.noSuffix || form.suffix.trim() ? '' : 'Enter suffix or tick the box'
  errorInput.email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email) ? '' : 'Enter a valid e-mail'
  errorInput.contact = /^09\d{2}-\d{3}-\d{4}$/.test(form.contact) ? '' : 'Use the format 09XX-XXX-XXXX'

  return !errorInput.familyName && !errorInput.firstName && !errorInput.middleName
    && !errorInput.suffix && !errorInput.email && !errorInput.contact
}

const dialogShow = ref(false)

function proceed() {
  if (!validate()) return
  dialogShow.value = true
}

function confirm() {
  dialogShow.value = false
  router.push('/profileinput')
}

</script>