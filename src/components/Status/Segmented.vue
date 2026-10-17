<script setup>
import { computed, useId } from "vue";
import { useSettingsStore } from "@stores/settings";
import Base from "./Base.vue";
const props = defineProps({ icon: {}, color: String, percentage: Number, filled: Boolean });
const settings = useSettingsStore();
const id = "hud-segments-" + useId();
const clamped = computed(() => Math.min(100, Math.max(0, Number(props.percentage) || 0)));
const circumference = 2 * Math.PI * 18;
</script>
<template>
  <Base :color="color">
    <svg class="size-11 -rotate-90" viewBox="0 0 40 40">
      <defs><clipPath :id="id"><path d="m16.13.38c2.7-.53,5.39-.5,7.93.03l-3.86,19.53,14.79-13.19c1.72,1.94,3.08,4.24,3.95,6.81l-18.74,6.38,18.83,6.21c-.82,2.53-2.14,4.87-3.87,6.88l-14.96-13.1,4.07,19.59c-.07.01-.13.03-.2.04-2.64.55-5.28.55-7.78.08l3.9-19.71-15.06,13.44c-1.77-1.97-3.17-4.3-4.06-6.92l19.12-6.51L1.04,13.63c.86-2.56,2.23-4.92,4.02-6.92l15.13,13.24L16.13.38h0Zm10.3.68h0l-6.23,18.88L13.74,1.01c-2.61.86-4.95,2.22-6.92,3.95l13.37,14.99L.4,16.03c-.52,2.57-.55,5.29.02,8.03l19.78-4.11-13.28,15.18c2.03,1.76,4.41,3.1,6.98,3.92l6.3-19.1,6.44,18.92c2.58-.9,4.88-2.3,6.81-4.06l-13.26-14.86,19.44,3.85c.49-2.52.5-5.19-.06-7.86h0s-19.38,4.01-19.38,4.01l13.06-14.92c-1.99-1.75-4.31-3.11-6.83-3.96Z" /></clipPath></defs>
      <circle v-if="filled" r="20" cx="20" cy="20" class="fill-black/50" />
      <g :clip-path="'url(#' + id + ')'">
        <circle :r="filled ? 17 : 18" cx="20" cy="20" fill="none" stroke-width="4" :class="filled ? 'stroke-white/5' : 'stroke-black/50'" />
        <circle :r="filled ? 17 : 18" cx="20" cy="20" fill="none" stroke-width="4" class="stroke-main transition-[stroke-dashoffset] duration-300 ease-linear" :stroke-dasharray="circumference" :stroke-dashoffset="circumference * (1 - clamped / 100)" />
      </g>
    </svg>
    <component :is="icon" class="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 drop-shadow-light" :style="{ color: 'rgb(' + (settings.icons || 'var(--hud-' + color + ')') + ')' }" />
    <p v-if="settings.showPercentage" class="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-semibold drop-shadow-light">{{ Math.floor(clamped) }}%</p>
  </Base>
</template>
