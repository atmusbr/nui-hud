<script setup>
import { theme } from "@stores/theme";

defineProps({
  icon: {},
  text: {},
  active: { type: Boolean },
});
</script>

<template>
  <div class="flex items-center gap-2.5">
    <component
      :is="icon"
      :class="[
        'size-5 min-w-5 min-h-5',
        active ? 'text-green-500' : 'opacity-75',
      ]"
    />
    <div
      :class="[
        'text-sm font-medium h-[1.625rem] px-2.5 rounded flex items-center uppercase tracking-widest whitespace-nowrap',
        theme.grayscale ? 'bg-white text-from' : 'bg-main text-mainText',
      ]"
    >
      {{ text }}
    </div>
  </div>
</template>
