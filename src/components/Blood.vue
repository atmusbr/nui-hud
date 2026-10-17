<script setup>
import { useSettingsStore } from "@stores/settings";

const settings = useSettingsStore();
</script>

<template>
  <Transition name="fade">
    <div v-if="settings.blood" class="absolute top-0 left-0 size-full">
      <img src="/images/blood.webp" class="size-full opacity-80" />
    </div>
  </Transition>
</template>
