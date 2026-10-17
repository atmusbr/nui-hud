<script setup>
import { useSettingsStore } from "@stores/settings";
const settings = useSettingsStore();

defineProps({ color: {} });
</script>

<template>
  <div
    :class="['relative text-main', { 'mb-6': settings.showPercentage }]"
    :style="{ '--main': `var(--hud-${color})` }"
  >
    <slot />
  </div>
</template>
