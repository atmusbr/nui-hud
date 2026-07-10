<script setup lang="ts">
import { useSettingsStore } from '@/stores/settings';
import { theme } from '@/stores/theme';

const store = useSettingsStore();
</script>

<template>
  <div
    class="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
  >
    <div
      class="w-[30rem] p-6 rounded-lg text-center bg-default overflow-hidden relative"
    >
      <div
        class="absolute top-0 left-0 w-full h-full z-0 pointer-events-none opacity-50"
      >
        <div
          class="absolute -top-28 -left-24 w-48 h-48 opacity-40"
          :class="
            theme.grayscale
              ? 'bg-shadow-circle-grayscale'
              : 'bg-shadow-circle'
          "
        ></div>
        <div
          class="absolute -top-14 -left-12 w-48 h-48 opacity-20"
          :class="
            theme.grayscale
              ? 'bg-shadow-circle-grayscale'
              : 'bg-shadow-circle'
          "
        ></div>
        <div
          class="absolute -bottom-12 -right-7 w-44 h-44 opacity-25"
          :class="
            theme.grayscale
              ? 'bg-shadow-circle-grayscale'
              : 'bg-shadow-circle'
          "
        ></div>
        <div
          class="absolute -bottom-16 -right-14 w-48 h-48 opacity-15"
          :class="
            theme.grayscale
              ? 'bg-shadow-circle-grayscale'
              : 'bg-shadow-circle'
          "
        ></div>
      </div>
      <h1 class="text-xl px-2 font-semibold relative">{{ store.request.title }}</h1>
      <p
        class="text-white/70 text-sm mt-2 px-4 relative"
        v-html="store.request.message"
      ></p>
      <div class="flex items-center gap-4 mt-6 relative font-medium">
        <div
          class="flex-1 rounded-md py-3 px-3 text-reject-letter bg-reject-background"
        >
          Rejeitar ( U )
        </div>
        <div
          class="flex-1 rounded-md py-3 px-3 text-accept-letter bg-accept-background"
        >
          Aceitar ( Y )
        </div>
      </div>
    </div>
  </div>
</template>
