<script setup>
defineProps({
  icon: {},
  title: {},
  text: {},
  active: { type: Boolean },
});
</script>

<template>
  <div class="flex items-center gap-2.5 rounded-full border border-white/10 bg-black/25 px-2.5 py-1.5 shadow-[0_0.5rem_1.5rem_rgb(0_0_0/0.12)]">
    <div class="relative flex size-7 items-center justify-center rounded-full bg-white/10">
      <span
        v-if="active"
        class="absolute inset-0 rounded-full border border-green-500/50"
      />
      <component
        :is="icon"
        :class="[
          'relative size-4 min-w-4 min-h-4',
          active ? 'text-green-400' : 'text-white/75',
        ]"
      />
    </div>
    <div class="flex min-w-0 flex-col justify-center leading-none">
      <p v-if="title" class="mb-1 text-[0.55rem] font-medium uppercase tracking-[0.16em] text-white/45">
        {{ title }}
      </p>
      <p class="text-xs font-semibold tracking-wide whitespace-nowrap">{{ text }}</p>
    </div>
  </div>
</template>
