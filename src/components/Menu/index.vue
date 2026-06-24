<script setup>
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";
import Close from "@icons/Close.vue";
import CardStatus from "./Status.vue";
import CardInfo from "./Info.vue";
import CardVehicle from "./Vehicle.vue";
import CardIcons from "./Icons.vue";
import ViewStatus from "./views/Status.vue";
import ViewInfo from "./views/Info.vue";
import ViewIcons from "./views/Icons.vue";
import ViewVehicle from "./views/Vehicle.vue";

const settings = useSettingsStore();
</script>

<template>
  <div class="size-full relative z-[9998] flex items-center justify-center">
    <Transition name="fade" appear>
      <div
        v-if="settings.menu.display"
        class="absolute z-0 top-0 left-0 size-full bg-default opacity-65"
      ></div>
    </Transition>
    <Transition name="zoom" appear>
      <div
        v-if="settings.menu.display"
        class="relative z-10 w-[75rem] h-[50rem] bg-default rounded-2xl p-6"
      >
        <button
          class="absolute z-20 -top-3 -right-3 size-6 rounded-md flex items-center justify-center bg-white text-from/65 hover:bg-neutral-300 transition-colors"
          @click="settings.closeMenu"
        >
          <Close class="size-5" />
        </button>
        <div
          class="absolute top-0 left-0 size-full z-0 pointer-events-none opacity-50 overflow-hidden rounded-2xl"
        >
          <div
            :class="[
              'absolute -top-[34.5rem] -left-[30rem] w-[60rem] h-[60rem] opacity-40',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          ></div>
          <div
            :class="[
              'absolute -top-[17.5rem] -left-[15.5rem] w-[60rem] h-[60rem] opacity-20',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          ></div>
          <div
            :class="[
              'absolute -bottom-[15rem] -right-[8.25rem] w-[46rem] h-[45rem] opacity-40',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          ></div>
          <div
            :class="[
              'absolute -bottom-[20.5rem] -right-[17.5rem] w-[60rem] h-[60rem] opacity-20',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          ></div>
        </div>
        <Transition name="fade" mode="out-in" appear>
          <ViewStatus v-if="settings.menu.option === 'status'" key="status" />
          <ViewInfo v-else-if="settings.menu.option === 'info'" key="info" />
          <ViewIcons v-else-if="settings.menu.option === 'icons'" key="icons" />
          <ViewVehicle
            v-else-if="settings.menu.option === 'vehicle'"
            key="vehicle"
          />
          <div
            v-else
            class="relative z-10 size-full grid grid-cols-2 grid-rows-2 gap-6"
            key="main"
          >
            <CardStatus />
            <CardInfo />
            <CardVehicle />
            <CardIcons />
          </div>
        </Transition>
      </div>
    </Transition>
  </div>
</template>
