<script setup>
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";

const settings = useSettingsStore();
</script>

<template>
  <div class="w-full flex items-center justify-center gap-12">
    <div
      v-for="(item, index) in settings.shortcuts.items"
      :key="index"
      class="flex items-center gap-2 relative"
    >
      <div
        :class="[
          'relative h-8 min-w-8 flex items-center justify-center font-bold',
          theme.grayscale ? 'text-white' : 'text-mainText',
        ]"
      >
        <div
          class="absolute inset-0 rounded-[4px] border-2 border-main bg-neutral-900/50 bg-gradient-to-b from-main/0 to-main/20"
          aria-hidden="true"
        />
        <p class="relative px-2 tracking-wider">{{ item.Letter }}</p>
      </div>
      <div class="font-semibold drop-shadow-light">{{ item.Text }}</div>
    </div>
  </div>
</template>
