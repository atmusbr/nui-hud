<script setup>
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";
import Movable from "@components/Movable.vue";
import { useCustomizationStore } from "@stores/customization";

const settings = useSettingsStore();
const custom = useCustomizationStore();
</script>

<template>
  <Transition name="fade-top" appear>
    <Movable v-if="settings.display || custom.editing" name="logo" class="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2">
      <img
        :src="`./images/${theme.logo.image}`"
        class="hud-logo block max-w-32 object-contain"
        :style="{ height: theme.logo.size / 16 + 'rem' }"
      />
    </Movable>
  </Transition>
</template>

<style scoped>
.hud-logo {
  transform-style: preserve-3d;
  animation: rewritten 8s ease-in-out infinite;
}

@keyframes rewritten {
  10%, 100% {
    transform: rotateY(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hud-logo {
    animation: none;
  }
}
</style>
