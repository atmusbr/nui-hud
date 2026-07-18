<script setup>
import { useSettingsStore } from "@stores/settings";

const settings = useSettingsStore();
</script>

<template>
  <Transition name="fade">
    <div
      v-if="settings.display && settings.blood"
      class="absolute top-0 left-0 size-full"
    >
      <img
        :src="'./images/blood1.webp'"
        class="absolute top-0 left-0 w-96 opacity-80"
      />
      <img
        :src="'./images/blood2.webp'"
        class="absolute top-0 right-0 w-52 opacity-80"
      />
      <img
        :src="'./images/blood3.webp'"
        class="absolute -bottom-20 -left-20 w-96 opacity-80"
      />
    </div>
  </Transition>
</template>
