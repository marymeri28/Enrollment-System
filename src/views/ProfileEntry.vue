<template>
  <div class="h-dvh overflow-y-auto [scrollbar-none] [&::-webkit-scrollbar]:hidden">
    <div class="relative flex min-h-dvh w-full flex-col select-none">
      <img src="../assets/school.jpeg" alt="Background"
        class="fixed inset-0 h-full w-full scale-110 object-cover blur-sm" />
      <div class="fixed inset-0 bg-black/55"></div>

      <header
        class="relative z-20 mb-6 flex shrink-0 flex-col items-center justify-center gap-2 px-4 pt-5 text-center sm:mb-8 sm:flex-row sm:text-left">
        <img src="../assets/mccnhslogo-Photoroom.png" alt="mccnhslogo"
          class="h-20 w-20 object-contain sm:h-28 sm:w-28 lg:h-40 lg:w-40" />
        <div>
          <h1 class="font-serif text-5xl text-white drop-shadow-lg sm:text-6xl lg:text-8xl">ComEs</h1>
          <p class="font-serif text-base text-white/90 sm:text-xl lg:text-2xl">MCCNHS Enrollment System</p>
        </div>
      </header>

      <div class="z-10 mx-auto w-full max-w-6xl px-3 pb-8 sm:px-8">
        <Card class="mt-5 w-full rounded-lg border border-white/60 bg-blue-200/50 shadow-lg backdrop-blur-md">
          <CardHeader class="px-2 sm:px-4 md:px-8">
            <CardContent class="p-2 font-serif md:p-4">

              <CardTitle class="mb-4 block font-serif text-2xl font-bold sm:text-3xl">Profile Entry</CardTitle>
              <CardDescription class="mb-4 font-serif text-sm font-normal text-black sm:text-base">
                Reminder: Kindly provide accurate and complete details. All fields marked with an asterisk (*) must be
                filled in. <br class="hidden sm:block" /> For names, always start with the last name
              </CardDescription>

              <hr class="mb-4 border-black" />

              <form class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">


                <!-- School Year -->
                <div class="flex flex-col gap-1">
                  <Label for="schoolyear" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>School Year
                  </Label>
                  <Input id="schoolyear" type="text" class="h-9 w-full rounded-lg border-0 bg-gray-200 p-2"
                    placeholder="Enter school year to enroll" />
                </div>

                <!-- Grade Level -->
                <div class="flex flex-col gap-1">
                  <Label for="gradelevel" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>Grade Level
                  </Label>
                  <Input id="gradelevel" type="text" class="h-9 w-full rounded-lg border-0 bg-gray-200 p-2"
                    placeholder="Enter grade level to enroll" />
                </div>

                <!-- LRN -->
                <div class="flex flex-col gap-1 sm:col-span-2 lg:row-start-1 lg:col-start-3">
                  <Label for="lrn" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>Learners Reference No. (LRN)
                  </Label>
                  <input id="lrn" type="text" inputmode="numeric" maxlength="12"
                    class="h-9 w-full rounded-lg border-0 bg-gray-200 p-2" placeholder="Enter LRN if applicable" />
                </div>

                <hr class="col-span-full border-black lg:row-start-2" />

                <!-- Last Name -->
                <div class="flex flex-col gap-1 lg:row-start-3 lg:col-start-1">
                  <Label for="lastName" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>Last Name
                  </Label>
                  <input id="lastName" type="text" class="h-9 w-full rounded-lg border-0 bg-gray-200 p-2"
                    placeholder="Enter last name" />
                </div>

                <!-- First Name -->
                <div class="flex flex-col gap-1 lg:row-start-3 lg:col-start-2">
                  <Label for="firstName" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>First Name
                  </Label>
                  <input id="firstName" type="text" class="h-9 w-full rounded-lg border-0 bg-gray-200 p-2"
                    placeholder="Enter first name" />
                </div>

                <!-- Middle Name -->
                <div class="flex flex-col gap-1 lg:row-start-3 lg:col-start-3">
                  <Label for="middleName" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>Middle Name
                  </Label>
                  <input id="middleName" type="text" class="h-9 w-full rounded-lg border-0 bg-gray-200 p-2"
                    placeholder="Enter middle name" />
                  <label class="flex cursor-pointer items-center gap-2 font-serif text-xs text-gray-700">
                    <input type="checkbox" class="h-4 w-4 cursor-pointer" />
                    I have no middle name
                  </label>
                </div>

                <!-- Suffix -->
                <div class="flex flex-col gap-1 lg:row-start-3 lg:col-start-4">
                  <Label for="suffix" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>Suffix
                  </Label>
                  <input id="suffix" type="text" class="h-9 w-full rounded-lg border-0 bg-gray-200 p-2"
                    placeholder="eg., Jr., Sr., III" />
                  <label class="flex cursor-pointer items-center gap-2 font-serif text-xs text-gray-700">
                    <input type="checkbox" class="h-4 w-4 cursor-pointer" />
                    I have no suffix
                  </label>
                </div>

                <!-- Birthdate -->
                <div class="flex flex-col gap-1 lg:row-start-4 lg:col-start-1">
                  <Label for="birthdate" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>Birthdate
                  </Label>
                  <Popover>
                    <PopoverTrigger as-child>
                      <Button id="birthdate" type="button" variant="ghost"
                        :class="cn('h-9 w-full justify-start rounded-lg border-0 bg-gray-200 p-2 text-left font-normal hover:bg-gray-300', !birthdate && 'text-muted-foreground')">
                        <CalendarIcon class="mr-2 h-4 w-4" />
                        {{ birthdate ? df.format(birthdate.toDate(getLocalTimeZone())) : 'mm/dd/yyyy' }}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent class="w-auto p-0">
                      <Calendar v-model="birthdate" :initial-focus="true" :default-placeholder="defaultPlaceholder"
                        layout="month-and-year" />
                    </PopoverContent>
                  </Popover>
                </div>

                <!-- Age -->
                <div class="flex flex-col gap-1 lg:row-start-4 lg:col-start-2">
                  <Label for="age" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>Age
                  </Label>
                  <input id="age" type="text" inputmode="numeric" class="h-9 w-full rounded-lg border-0 bg-gray-200 p-2"
                    placeholder="Enter age" />
                </div>

                <!-- Sex -->
                <div class="flex flex-col gap-1 lg:row-start-4 lg:col-start-3">
                  <span class="flex min-h-5 items-center text-sm font-bold text-blue-950">
                    <span class="text-red-600">*</span>Sex
                  </span>
                  <div class="flex h-9 flex-row items-center gap-6 sm:justify-center">
                    <label class="flex cursor-pointer items-center gap-2 font-serif text-gray-700">
                      <input type="radio" name="sex" value="Male" class="h-5 w-5 cursor-pointer" />
                      Male
                    </label>
                    <label class="flex cursor-pointer items-center gap-2 font-serif text-gray-700">
                      <input type="radio" name="sex" value="Female" class="h-5 w-5 cursor-pointer" />
                      Female
                    </label>
                  </div>
                </div>

                <!-- Religion -->
                <div class="flex flex-col gap-1 lg:row-start-4 lg:col-start-4">
                  <Label for="religion" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>Religion
                  </Label>
                  <Select v-model="religion">
                    <SelectTrigger id="religion" class="h-9 w-full rounded-lg border-0 bg-gray-200 p-2">
                      <SelectValue placeholder="Select a Religion" />
                    </SelectTrigger>
                    <SelectContent class="font-serif text-[15px]">
                      <SelectItem v-for="r in religions" :key="r" :value="r">{{ r }}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <!-- IP Community -->
                <div class="flex flex-col gap-1 sm:col-span-2 lg:row-start-5 lg:col-start-1 lg:col-span-3">
                  <span class="flex min-h-5 items-center text-sm font-bold text-blue-950">
                    <span class="text-red-600">*</span>Belonging to any Indigenous People (IP) Community/Indigenous
                    Cultural Community?
                  </span>
                  <div class="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                    <div class="flex gap-4">
                      <label class="flex cursor-pointer items-center gap-2 font-serif text-gray-700">
                        <input type="radio" name="ip" value="No" class="h-5 w-5 cursor-pointer" />
                        No
                      </label>
                      <label class="flex cursor-pointer items-center gap-2 font-serif text-gray-700">
                        <input type="radio" name="ip" value="Yes" class="h-5 w-5 cursor-pointer" />
                        Yes
                      </label>
                    </div>
                    <label
                      class="flex flex-col gap-1 font-serif font-normal text-black sm:flex-row sm:items-center sm:gap-2">
                      If yes, please specify:
                      <input id="ipSpecify" type="text" class="h-7 w-full rounded-lg border-0 bg-gray-200 p-2 sm:w-xs"
                        placeholder="e.g., Igorot, Lumad, Mangyan." />
                    </label>
                  </div>
                </div>

                <!-- PWD -->
                <div class="flex flex-col gap-1 sm:col-span-2 lg:row-start-6 lg:col-start-1 lg:col-span-3">
                  <span class="flex min-h-5 items-center text-sm font-bold text-blue-950">
                    <span class="text-red-600">*</span>Is the learner a person with disability (PWD)?
                  </span>
                  <div class="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                    <div class="flex gap-4">
                      <label class="flex cursor-pointer items-center gap-2 font-serif text-gray-700">
                        <input type="radio" name="pwd" value="No" class="h-5 w-5 cursor-pointer" />
                        No
                      </label>
                      <label class="flex cursor-pointer items-center gap-2 font-serif text-gray-700">
                        <input type="radio" name="pwd" value="Yes" class="h-5 w-5 cursor-pointer" />
                        Yes
                      </label>
                    </div>
                    <label
                      class="flex flex-col gap-1 font-serif font-normal text-black sm:flex-row sm:items-center sm:gap-2">
                      If yes, please specify:
                      <input id="pwdSpecify" type="text" class="h-7 w-full rounded-lg border-0 bg-gray-200 p-2 sm:w-xs"
                        placeholder="e.g., Visual Impairment (if applicable)" />
                    </label>
                  </div>
                </div>

                <!-- Current Address -->
                <div class="flex flex-col gap-1 col-span-full lg:row-start-7">
                  <Label for="address" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>Current Address
                  </Label>
                  <input id="address" type="text" class="h-8 w-full rounded-lg border-0 bg-gray-200 p-2"
                    placeholder="Enter current address" />
                </div>

                <!-- Father's Name -->
                <div class="flex flex-col gap-1 lg:row-start-8 lg:col-start-1">
                  <Label for="fathersName" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>Father's Name
                  </Label>
                  <input id="fathersName" type="text" class="h-8 w-full rounded-lg border-0 bg-gray-200 p-2"
                    placeholder="Enter father's full name" />
                </div>

                <!-- Mother's Maiden Name -->
                <div class="flex flex-col gap-1 lg:row-start-8 lg:col-start-2">
                  <Label for="mothersMaiden" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>Mother's Maiden Name
                  </Label>
                  <input id="mothersMaiden" type="text" class="h-8 w-full rounded-lg border-0 bg-gray-200 p-2"
                    placeholder="Enter mother's maiden name" />
                </div>

                <!-- Legal Guardian -->
                <div class="flex flex-col gap-1 lg:row-start-8 lg:col-start-3">
                  <Label for="legalGuardian" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>Legal Guardian's Name
                  </Label>
                  <input id="legalGuardian" type="text" class="h-8 w-full rounded-lg border-0 bg-gray-200 p-2"
                    placeholder="Enter legal guardian's name" />
                </div>

                <!-- Contact Number -->
                <div class="flex flex-col gap-1 lg:row-start-8 lg:col-start-4">
                  <Label for="contactNum" class="flex min-h-5 items-center font-bold text-blue-950">
                    <span class="text-red-600">*</span>Contact Number
                  </Label>
                  <input id="contactNum" type="tel" inputmode="numeric"
                    class="h-8 w-full rounded-lg border-0 bg-gray-200 p-2" placeholder="09XX-XXX-XXXX" />
                </div>

                <hr class="col-span-full border-black lg:row-start-9" />


              </form>

              <CardDescription class="mt-4 font-serif text-sm font-normal text-black sm:text-base">
                I hereby certify that the information above given are true and correct to the best of my knowledge and I
                allow the Department of Education to use my child's details for the early registration data collection.
                The information herein shall be treated as confidential in compliance with Data Privacy act of 2012
              </CardDescription>

            </CardContent>
          </CardHeader>
        </Card>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import {
  Card,
  CardTitle,
  CardDescription,
  CardContent
}
  from '@/components/ui/card/';

import { Input } from '@/components/ui/input/';
import { Label } from '@/components/ui/label/';
import { DateFormatter, getLocalTimeZone, today, type DateValue } from '@internationalized/date'
import { CalendarIcon } from '@lucide/vue'
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from 'cn'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const birthdate = ref<DateValue>()
const maxDate = today(getLocalTimeZone())
const df = new DateFormatter('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' })
const defaultPlaceholder = today(getLocalTimeZone())

const religion = ref('')

const religions = [
  'Roman Catholic',
  'Islam',
  'Iglesia ni Cristo',
  'Born Again Christian',
  'Evangelical Christian',
  'Aglipayan (Philippine Independent Church)',
  'Seventh-day Adventist',
  'Baptist',
  "Jehovah's Witness",
  'Latter-day Saints (Mormon)',
  'United Church of Christ in the Philippines',
  'Methodist',
  'Buddhism',
  'Hinduism',
  'None',
  'Others',
]
</script>