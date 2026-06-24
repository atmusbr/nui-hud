<script setup>
import { computed } from "vue";
import { theme } from "@stores/theme";

const props = defineProps({ percentage: { default: 0 } });
const value = computed(() => Math.max(0, Math.min(100, props.percentage)));
</script>

<template>
  <div class="absolute inset-0 flex flex-col justify-end">
    <div
      class="relative transition-all"
      :class="theme.grayscale ? 'bg-neutral-100' : 'bg-main'"
      :style="{ height: value === 100 ? '100%' : `calc(${value}% - 0.25rem)` }"
    >
      <svg
        v-if="value > 0 && value < 100"
        class="absolute -top-2 left-0 w-full h-2"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        viewBox="0 24 150 28"
        preserveAspectRatio="none"
        shape-rendering="auto"
      >
        <defs>
          <path
            id="wave"
            d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352Z"
          />
        </defs>
        <g class="parallax">
          <use
            :class="theme.grayscale ? 'fill-neutral-100/70' : 'fill-main/70'"
            xlink:href="#wave"
            x="48"
            y="0"
          />
          <use
            :class="theme.grayscale ? 'fill-neutral-100/50' : 'fill-main/50'"
            xlink:href="#wave"
            x="48"
            y="3"
          />
          <use
            :class="theme.grayscale ? 'fill-neutral-100/30' : 'fill-main/30'"
            xlink:href="#wave"
            x="48"
            y="5"
          />
          <use
            :class="theme.grayscale ? 'fill-neutral-100' : 'fill-main'"
            xlink:href="#wave"
            x="48"
            y="7"
          />
        </g>
      </svg>
    </div>
  </div>
</template>
