<script setup>
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";

const settings = useSettingsStore();
</script>

<template>
  <Transition name="fade-top">
    <div
      v-if="settings.display"
      class="absolute top-10 left-1/2 -translate-x-1/2"
    >
      <img :src="`./images/${theme.logo.image}`" :style="{ height: theme.logo.size / 16 + 'rem' }" />
    </div>
  </Transition>
</template>
