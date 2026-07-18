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
          'relative h-8 min-w-8 flex items-center justify-center rounded-md font-bold',
          theme.grayscale ? 'bg-black text-white' : 'bg-main text-mainText',
        ]"
      >
        <div class="absolute top-0 left-0 size-full p-0.5">
          <div class="relative size-full">
            <div
              :class="[
                'absolute rounded top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 border border-dashed size-full',
                theme.grayscale ? 'border-white/30' : 'border-from/30',
              ]"
            />
          </div>
        </div>
        <p class="px-2 tracking-wider">{{ item.Letter }}</p>
      </div>
      <div class="font-semibold drop-shadow-light">{{ item.Text }}</div>
    </div>
  </div>
</template>
