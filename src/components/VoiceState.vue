<script setup>
import { theme } from "@stores/theme";
</script>

<template>
  <div
    class="absolute z-[9999] top-0 left-0 size-full flex flex-col items-center justify-center bg-from"
  >
    <div
      class="absolute z-0 top-0 left-0 size-full bg-default pointer-events-none opacity-50"
    >
      <div
        :class="[
          'absolute -top-[34.5rem] -left-[30rem] w-[60rem] h-[60rem] opacity-40',
          theme.grayscale ? 'bg-shadow-circle-grayscale' : 'bg-shadow-circle',
        ]"
      ></div>
      <div
        :class="[
          'absolute -top-[17.5rem] -left-[15.5rem] w-[60rem] h-[60rem] opacity-20',
          theme.grayscale ? 'bg-shadow-circle-grayscale' : 'bg-shadow-circle',
        ]"
      ></div>
      <div
        :class="[
          'absolute -bottom-[15rem] -right-[8.25rem] w-[46rem] h-[45rem] opacity-40',
          theme.grayscale ? 'bg-shadow-circle-grayscale' : 'bg-shadow-circle',
        ]"
      ></div>
      <div
        :class="[
          'absolute -bottom-[20.5rem] -right-[17.5rem] w-[60rem] h-[60rem] opacity-20',
          theme.grayscale ? 'bg-shadow-circle-grayscale' : 'bg-shadow-circle',
        ]"
      ></div>
    </div>
    <div class="relative text-white text-xl font-bold w-96 text-center">
      Você precisa estar conectado em uma sala do discord.
    </div>
  </div>
</template>
