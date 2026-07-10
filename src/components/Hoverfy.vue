<script setup lang="ts">
import { useSettingsStore } from '@/stores/settings';

const store = useSettingsStore()
</script>

<template>
  <div class="absolute bottom-16 left-1/2 -translate-x-1/2 overflow-hidden flex items-center gap-3" >
    <p class="relative font-bold leading-5">
      {{ store.hoverfy.title }}
    </p>
    <div class="relative">
      <svg class="overflow-visible size-9" width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.5" y="0.5" width="31" height="31" rx="4" class="fill-neutral-900/50" />
        <rect x="0.5" y="0.5" width="31" height="31" rx="4" fill="url(#button)" />
        <rect x="0.5" y="0.5" width="31" height="31" rx="4" class="stroke-main stroke-2" />
        <defs>
          <linearGradient id="button" x1="16" y1="0" x2="16" y2="32" gradientUnits="userSpaceOnUse">
            <stop style="stop-color: rgb(var(--main))" stop-opacity="0" />
            <stop offset="1" style="stop-color: rgb(var(--main))" stop-opacity="0.2" />
          </linearGradient>
        </defs>
      </svg>
      <p class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold text-lg">
        {{ store.hoverfy.key }}
      </p>
    </div>
    <p class="relative font-bold leading-5">
      {{ store.hoverfy.legend }}
    </p>
  </div>
</template>
