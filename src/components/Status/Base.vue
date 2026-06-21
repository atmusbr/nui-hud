<script setup>
import { theme } from "@stores/theme";

defineProps({ color: {} });
</script>

<template>
  <div
    :class="['relative text-main', { 'mb-6': theme.percentage }]"
    :style="{ '--main': `var(--hud-${color})` }"
  >
    <slot />
  </div>
</template>
