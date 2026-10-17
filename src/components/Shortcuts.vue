<script setup>
import { useHudPreview } from "@composables/useHudPreview";

const { shortcuts } = useHudPreview();
</script>

<template>
  <div class="flex w-full flex-wrap items-center justify-center gap-x-8 gap-y-3 px-10">
    <div
      v-for="(item, index) in shortcuts.items"
      :key="index"
      class="relative flex items-center gap-2"
    >
      <div class="relative flex h-8 min-w-8 shrink-0 items-center justify-center font-bold leading-none">
        <div
          class="absolute inset-0 rounded-[4px] border-2 border-main bg-neutral-900/50 bg-gradient-to-b from-main/0 to-main/20"
          aria-hidden="true"
        />
        <p class="relative px-2 tracking-wider">{{ item.Letter }}</p>
      </div>
      <div class="font-semibold leading-5 drop-shadow-light">{{ item.Text }}</div>
    </div>
  </div>
</template>
