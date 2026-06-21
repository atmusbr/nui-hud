<script setup>
import { computed } from "vue";
import { theme } from "@stores/theme";
import { useSettingsStore } from "@stores/settings";
import Base from "./Base.vue";

const props = defineProps({ icon: {}, color: {}, percentage: {} });
const settings = useSettingsStore();

const radius = 18;
const circumference = 2 * Math.PI * radius;
const clamped = computed(() => Math.min(Math.max(props.percentage, 0), 100));
</script>

<template>
  <Base :color="color">
    <svg class="w-11 h-11 -rotate-90" viewBox="0 0 40 40">
      <circle :r="14" :cx="20" :cy="20" class="fill-black/50" />
      <circle :r="14" :cx="20" :cy="20" class="fill-main/30" />
      <circle
        :r="radius"
        :cx="20"
        :cy="20"
        fill="transparent"
        :stroke-width="4"
        class="stroke-black/50"
      />
      <circle
        :r="radius"
        :cx="20"
        :cy="20"
        fill="transparent"
        :stroke-width="4"
        class="stroke-main/30"
      />
      <circle
        :r="radius"
        :cx="20"
        :cy="20"
        fill="transparent"
        :stroke-width="4"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="circumference * ((100 - clamped) / 100)"
        class="transition-all stroke-main"
      />
    </svg>
    <component
      :is="icon"
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4"
      :style="{
        color: `rgb(${settings.icons || `var(--hud-${color})`}${settings.icons ? ' / 0.8' : ''})`,
      }"
    />
    <p
      v-if="theme.percentage"
      class="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-semibold drop-shadow-light"
    >
      {{ Math.floor(clamped) }}%
    </p>
  </Base>
</template>
