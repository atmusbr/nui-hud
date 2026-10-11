<script setup>
defineProps({
  icon: {},
  title: {},
  text: {},
  active: { type: Boolean },
});
</script>

<template>
  <div class="relative flex items-center gap-3 px-1">
    <div
      :class="[
        'relative flex size-8 items-center justify-center rounded-[0.65rem] border shadow-[0_0.5rem_1.25rem_rgb(0_0_0/0.15)]',
        active
          ? 'border-green-500/40 bg-green-500/10 text-green-400'
          : 'border-white/15 bg-white/10 text-white/80',
      ]"
    >
      <span class="absolute -inset-px rounded-[0.65rem] border border-white/5" />
      <component :is="icon" class="relative size-4 min-w-4 min-h-4" />
    </div>
    <div class="flex min-w-0 flex-col items-start justify-center leading-none">
      <p v-if="title" class="mb-1 text-[0.55rem] font-medium uppercase tracking-[0.16em] text-white/45">
        {{ title }}
      </p>
      <p class="text-sm font-semibold tracking-wide whitespace-nowrap">{{ text }}</p>
    </div>
  </div>
</template>
