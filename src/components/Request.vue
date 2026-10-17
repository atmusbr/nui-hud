<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { useSettingsStore } from '@/stores/settings';
import { theme } from '@/stores/theme';

const store = useSettingsStore();
const progress = ref(100);
const requestDuration = 30000;
let progressStartTimeout: ReturnType<typeof setTimeout> | null = null;
let progressTimeout: ReturnType<typeof setTimeout> | null = null;

onMounted(() => {
  progressStartTimeout = setTimeout(() => {
    progress.value = 0;
  }, 100);
  progressTimeout = setTimeout(() => {
    progress.value = 0;
    store.requestResponse(false);
  }, requestDuration);
});

onBeforeUnmount(() => {
  if (progressStartTimeout !== null) clearTimeout(progressStartTimeout);
  if (progressTimeout !== null) clearTimeout(progressTimeout);
});
</script>

<template>
  <div
    class="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
  >
    <div
      class="w-[30rem] max-w-[calc(100vw-5rem)] p-6 rounded-lg text-center bg-default overflow-hidden relative"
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
      <h1 class="relative break-words px-2 text-xl font-semibold leading-tight">{{ store.request.title }}</h1>
      <p
        class="relative mt-3 break-words px-2 text-sm leading-relaxed text-white/70"
        v-html="store.request.message"
      ></p>
      <div class="flex items-center gap-4 mt-6 relative font-medium">
        <button
          class="flex flex-1 items-center justify-center gap-2 rounded-md border border-reject-background/60 bg-reject-background/90 px-3 py-3 text-reject-letter transition-colors hover:bg-reject-background focus-visible:ring-2 focus-visible:ring-reject-background"
          type="button"
          @click="store.requestResponse(false)"
        >
          <span>Rejeitar</span>
          <span class="rounded bg-black/20 px-1.5 py-0.5 text-xs font-bold tracking-wider">U</span>
        </button>
        <button
          class="flex flex-1 items-center justify-center gap-2 rounded-md border border-accept-background/60 bg-accept-background/90 px-3 py-3 text-accept-letter transition-colors hover:bg-accept-background focus-visible:ring-2 focus-visible:ring-accept-background"
          type="button"
          @click="store.requestResponse(true)"
        >
          <span>Aceitar</span>
          <span class="rounded bg-black/20 px-1.5 py-0.5 text-xs font-bold tracking-wider">Y</span>
        </button>
      </div>
      <div class="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-black/40">
        <div
          class="h-full origin-left bg-main shadow-[0_0_0.5rem_rgb(var(--main)/0.9)] transition-transform ease-linear"
          :style="{
            transform: `scaleX(${progress / 100})`,
            transitionDuration: `${requestDuration}ms`,
          }"
        ></div>
      </div>
    </div>
  </div>
</template>
