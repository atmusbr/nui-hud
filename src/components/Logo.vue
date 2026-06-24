<script setup>
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";

const settings = useSettingsStore();
const logo = new URL("/images/logo.png", import.meta.url).href;
</script>

<template>
  <Transition name="fade-top">
    <div
      v-if="settings.display"
      class="absolute top-10 left-1/2 -translate-x-1/2"
    >
      <img :src="logo" :style="{ height: theme.logo / 16 + 'rem' }" />
    </div>
  </Transition>
</template>
