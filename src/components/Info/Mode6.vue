<script setup>
import { theme } from "@stores/theme";

defineProps({
  icon: {},
  title: {},
  text: {},
  active: { type: Boolean },
});
</script>

<template>
  <div class="flex min-h-8 items-center gap-2">
    <div class="relative flex size-7 shrink-0 rotate-45 items-center justify-center">
      <div
        :class="[
          'absolute inset-0 rounded-[0.35rem] border transition-colors',
          theme.grayscale
            ? 'border-white/60 bg-white/10'
            : 'border-main/70 bg-main/10',
        ]"
      />
      <div
        :class="[
          'absolute inset-[0.25rem] rounded-[0.25rem] border',
          theme.grayscale ? 'border-white/15 bg-white/10' : 'border-main/20 bg-main/20',
        ]"
      />
      <component
        :is="icon"
        :class="[
          'relative z-10 size-3.5 min-w-3.5 min-h-3.5 -rotate-45 drop-shadow-light',
          active ? 'text-green-400' : theme.grayscale ? 'text-white/90' : 'text-mainText',
        ]"
      />
    </div>
    <div class="flex min-w-0 flex-col justify-center leading-none">
      <p v-if="title" class="mb-0.5 text-[0.5rem] font-medium uppercase tracking-[0.18em] text-white/45">
        {{ title }}
      </p>
      <p class="text-sm font-semibold tracking-wide whitespace-nowrap">{{ text }}</p>
    </div>
  </div>
</template>
