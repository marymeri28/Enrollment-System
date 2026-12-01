<template>
  <div class="flex w-full flex-col gap-1">
    <Label :for="id" class="flex min-h-5 items-center font-bold text-blue-950">
      <span v-if="required" class="text-red-600">*</span>{{ label }}
    </Label>

    <div role="button" tabindex="0" @click="openPicker" @keydown.enter.prevent="openPicker"
      class="relative flex h-24 w-full cursor-pointer items-stretch gap-3 rounded-xl border border-gray-800 bg-white p-1 hover:bg-gray-50"
      :class="status === 'uploading' && 'cursor-wait'">

      <div class="flex aspect-square h-full shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-300">
        <img v-if="preview" :src="preview" alt="Preview" class="h-full w-full object-cover" />
        <ImageIcon v-else class="h-8 w-8 text-gray-600" />
      </div>

      <div v-if="!photo" class="flex flex-1 items-center pr-3 text-sm text-gray-800 sm:text-base">
        Upload an image not exceeding {{ maxMb }}mb
      </div>

      <div v-else class="flex min-w-0 flex-1 flex-col justify-between py-2 pr-3">
        <p class="truncate pr-6 text-sm text-gray-900 sm:text-base">{{ photo.name }}</p>

        <div v-if="status === 'uploading'" class="flex items-center gap-2">
          <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200">
            <div class="h-full rounded-full bg-blue-950 transition-all duration-150"
              :style="{ width: progress + '%' }"></div>
          </div>
          <span class="w-9 text-right text-xs text-gray-700">{{ progress }}%</span>
        </div>

        <p v-else-if="status === 'success' && uploadedAt" class="text-right text-sm text-gray-900 sm:text-base">
          {{ formatDate(uploadedAt) }} {{ formatSize(photo.size) }}
        </p>

        <p v-else-if="status === 'error'" class="text-right text-xs text-red-900">Upload failed</p>
      </div>

      <button v-if="photo" type="button" @click.stop="removePhoto" aria-label="Remove image"
        class="absolute right-2 top-2 cursor-pointer rounded p-0.5 text-gray-500 hover:bg-gray-200 hover:text-gray-800">
        <X class="h-4 w-4" />
      </button>
    </div>

    <input ref="fileInput" :id="id" type="file" accept="image/jpeg,image/png,image/webp" class="hidden"
      @change="onFileChange" />

    <p v-if="photoError" class="text-xs text-red-900">{{ photoError }}</p>
  </div>
</template>

<script setup lang="ts">
import { ImageIcon, X } from '@lucide/vue'
import { Label } from '@/components/ui/label'
import { useFileUpload } from '@/composables/useFileUpload'
import { formatSize, formatDate } from '@/utils/formatters'

const props = withDefaults(defineProps<{
  id: string
  label: string
  required?: boolean
  maxMb?: number
  uploadUrl?: string
}>(), { required: true, maxMb: 8, uploadUrl: '' })

const model = defineModel<File | null>({ default: null })

const {
  fileInput, photo, preview, uploadedAt, progress, status, photoError, maxMb,
  openPicker, onFileChange, removePhoto,
} = useFileUpload({
  fieldName: props.id,
  maxMb: props.maxMb,
  uploadUrl: props.uploadUrl,
  onSuccess: (file) => (model.value = file),
  onRemove: () => (model.value = null),
})
</script>