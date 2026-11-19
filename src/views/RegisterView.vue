<!-- <template>
  <div class=" flex h-screen w-full flex-col select-none">
    <img src="../assets/school.jpeg" alt="Background"
      class="fixed inset-0 h-full w-full object-cover blur-sm scale-110" />
    <div class="fixed inset-0 bg-black/55"></div>

    <header class="relative z-20 flex shrink-0 items-center justify-center gap-2 pt-5 mb-8">
      <img src="../assets/division.png" alt="deped seal" class="h-20 w-20 object-contain" />
      <img src="../assets/mccnhslogo-Photoroom.png" alt="mccnhslogo" class="h-40 w-40 object-contain" />
      <img src="../assets/kagawaran.png" alt="school seal" class="h-18 w-18 object-contain" />
    </header>

    <main class="relative flex-grid flex-1 items-start justify-center">
      <div class="flex flex-1 items-center justify-center">
        <Card class="w-full max-w-xl rounded-lg border-2 border-black bg-pink-300 p-6 mb-20">
          <CardHeader>
            <h1 class="text-2xl font-bold text-right pr-13">ComES</h1>
            <CardContent>

              <div class="grid grid-cols-3 items-center gap-4">

              <div class="col-span-2 flex flex-col gap-4 ml-auto item-right">
                <div class=" w-2/3 rounded-lg border border-pink-200 p-4">
                  <p class="text-[10px] mb-3">For New Enrollees, click the Register button below</p>
                  <div class="flex gap-3">
                    <RouterLink to="/admission"
                      class="cursor-pointer rounded-lg bg-white px-7 py-2.5 font-semibold text-blue-950 hover:bg-gray-200">
                      Register</RouterLink>
                  </div>
                </div>

                <div class="w-2/3 rounded-lg border border-pink-200 p-4">
                  <p class="text-[10px] mb-10">For students/applicants with existing account, login here </p>
                  <div class="flex flex-col gap-2 text-[10px]">
                    <label for="text">Email Address/Full Name</label>
                    <Input id="text" placeholder="Enter your email or full name" class="p-2 border border-pink-200 rounded-lg" />
                    <label for="password">Password</label>
                    <Input id="password" type="password" placeholder="Enter your password" class="p-2 border border-pink-200 rounded-lg" />
                  </div>
                  <div class="flex justify-end mt-2">
                    <RouterLink to="/forgot-password" class="text-[10px] text-blue-950 hover:underline">Forgot Password?</RouterLink>
                  </div>
                
                  <div class="flex gap-3">
                    <RouterLink to="/admission"
                      class="cursor-pointer rounded-lg bg-white px-7 py-2.5 font-semibold text-blue-950 hover:bg-gray-200">
                      Login</RouterLink>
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
</template>

<script lang="ts">
import { Router } from "lucide";
import { Card } from "@/components/ui/card";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import { Label } from "@/components/ui/label";
import CardContent from "@/components/ui/card/CardContent.vue";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RouterLink } from "vue-router";  
</script> -->

<template>
  <div
    class="overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-amber-400 [&::-webkit-scrollbar-track]:bg-blue-950">

    <div class=" flex h-screen w-full flex-col select-none">
      <img src="../assets/school.jpeg" alt="Background"
        class="fixed inset-0 h-full w-full object-cover blur-sm scale-110" />
      <div class="fixed inset-0 bg-black/55"></div>

      <header class="relative z-20 flex shrink-0 items-center justify-center gap-2 pt-5 mb-8">
        <img src="../assets/division.png" alt="deped seal" class="h-20 w-20 object-contain" />
        <img src="../assets/mccnhslogo-Photoroom.png" alt="mccnhslogo" class="h-40 w-40 object-contain" />
        <img src="../assets/kagawaran.png" alt="school seal" class="h-18 w-18 object-contain" />
      </header>

      <main class="relative flex-grid flex-1 items-start justify-center">
        <div class="flex flex-1 items-center justify-center">
          <Card class="w-full max-w-xl rounded-lg shadow-lg bg-blue-200/50 p-6 mb-20">
            <CardHeader>
              <CardContent>

                <div class="grid grid-cols-3 items-center gap-4">


                  <div class="col-span-1 flex h-full items-center flex-col justify-center text-center gap-3">
                    <CardTitle class="text-4xl font-['Bevan'] tracking-wide">ComEs</CardTitle>

                    <p class="font-serif text-[13px] text-black">
                      No Long wait, No Sunburn Fate—<br />
                      Register Online Before It's Late!
                    </p>
                  </div>


                  <div class="col-span-2 flex flex-col gap-4 ml-auto justify-center">
                    <div class=" w-4/4 rounded-lg border border-gray-200 p-4">
                      <p class="text-[12px] mb-3 font-serif">For New Enrollees, click the Register button below</p>
                      <div class="flex gap-3">
                        <RouterLink to="/admission"
                          class="cursor-pointer rounded-lg bg-white/80 px-7 py-2.5 font-semibold text-blue-950 hover:bg-gray-200 w-full text-center font-serif">
                          Register</RouterLink>

                      </div>
                      <p class="text-[12px] font-serif mt-3">The Register button is only enabled during enrollment periods</p>
                    </div>

                    <div class="w-4/4 rounded-lg border border-gray-200 p-4">
                      <p class="text-[12px] font-serif mb-10">For students/applicants with existing account, login here </p>
                      <div class="flex flex-col gap-2 text-[11px]">
                        <label for="text" class="font-serif text-[12px]">Email Address/Full Name</label>
                        <Input id="text" placeholder="Enter your email or full name"
                          class="p-2 border border-gray-200 rounded-lg" />
                        <label for="password" class="text-[12px] font-serif">Password</label>
                        <Input id="password" type="password" placeholder="Enter your password"
                          class="p-2 border border-gray-200 rounded-lg" />
                      </div>
                      <div class="flex justify-end mt-2">
                        <RouterLink to="/forgot-password" class="text-[11px] text-blue-950 hover:underline">Forgot
                          Password?</RouterLink>
                      </div>

                      <div class="flex gap-3  h-10">
                        <RouterLink to="/admission"
                          class="cursor-pointer rounded-lg bg-white/80 px-5 py-2 font-semibold text-blue-950 hover:bg-gray-200 font-serif">
                          Login</RouterLink>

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

<script lang="ts">
import { Router } from "lucide";
import { Card } from "@/components/ui/card";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import { Label } from "@/components/ui/label";
import CardContent from "@/components/ui/card/CardContent.vue";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RouterLink } from "vue-router";
import { Dialog } from "@/components/ui/dialog";
</script>