<script setup>
import { ref } from "vue";
import { useSettingsStore } from "@stores/settings";
import { useCustomizationStore } from "@stores/customization";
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
import Customization from "./Customization.vue";

const settings = useSettingsStore();
const custom = useCustomizationStore();
const section = ref("styles");
const tabs = [["styles", "Estilos"], ["adjustments", "Ajustes"]];
function selectTab(key) { section.value = key; settings.menu.option = ""; }
</script>

<template>
  <div class="size-full relative z-[9998] flex items-center justify-center">
    <Transition name="fade" appear>
      <div v-if="settings.menu.display" class="absolute z-0 top-0 left-0 size-full bg-default opacity-65" />
    </Transition>
    <Transition name="zoom" appear>
      <section v-if="settings.menu.display" role="dialog" aria-modal="true" aria-label="Personalizar HUD"
        class="pointer-events-auto relative z-10 flex h-[50rem] max-h-[90vh] w-[75rem] max-w-[94vw] flex-col gap-4 overflow-visible rounded-2xl border border-white/15 bg-default p-6 shadow-xl">
        <button type="button" aria-label="Fechar"
          class="absolute z-20 -top-3 -right-3 size-6 rounded-md flex items-center justify-center bg-white text-from/65 hover:bg-neutral-300 transition-colors"
          @click="settings.closeMenu">
          <Close class="size-5" />
        </button>
        <div class="absolute top-0 left-0 size-full z-0 pointer-events-none opacity-50 overflow-hidden rounded-2xl">
          <div :class="[
            'absolute -top-[34.5rem] -left-[30rem] w-[60rem] h-[60rem] opacity-40',
            theme.grayscale
              ? 'bg-shadow-circle-grayscale'
              : 'bg-shadow-circle',
          ]"></div>
          <div :class="[
            'absolute -top-[17.5rem] -left-[15.5rem] w-[60rem] h-[60rem] opacity-20',
            theme.grayscale
              ? 'bg-shadow-circle-grayscale'
              : 'bg-shadow-circle',
          ]"></div>
          <div :class="[
            'absolute -bottom-[15rem] -right-[8.25rem] w-[46rem] h-[45rem] opacity-40',
            theme.grayscale
              ? 'bg-shadow-circle-grayscale'
              : 'bg-shadow-circle',
          ]"></div>
          <div :class="[
            'absolute -bottom-[20.5rem] -right-[17.5rem] w-[60rem] h-[60rem] opacity-20',
            theme.grayscale
              ? 'bg-shadow-circle-grayscale'
              : 'bg-shadow-circle',
          ]"></div>
        </div>
        <div class="relative z-10 flex min-h-0 flex-1 flex-col gap-4">
          <header class="flex shrink-0 items-center gap-4 border-b border-white/10 pb-3">
            <div class="min-w-0 flex-1">
              <h1 class="truncate text-2xl font-bold leading-tight">Personalizar HUD</h1>
              <p class="mt-1 truncate text-sm text-white/45">Ajuste o visual, as cores e a posição de cada elemento.</p>
            </div>
            <nav aria-label="Personalização"
              class="flex shrink-0 items-center gap-1 rounded-xl border border-white/10 bg-black/20 p-1">
              <button v-for="[key, label] in tabs" :key="key" type="button"
                :aria-current="section === key ? 'page' : undefined"
                class="rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-all"
                :class="section === key ? 'bg-main text-mainText shadow-[0_0_1.25rem_rgb(var(--main)/.18)]' : 'text-white/50 hover:bg-white/5 hover:text-white'"
                @click="selectTab(key)">
                {{ label }}
              </button>
            </nav>
          </header>
          <div class="min-h-0 min-w-0 flex-1 overflow-hidden">
            <Transition name="fade" mode="out-in" appear>
              <template v-if="section === 'styles'">
                <ViewStatus v-if="settings.menu.option === 'status'" />
                <ViewInfo v-else-if="settings.menu.option === 'info'" />
                <ViewVehicle v-else-if="settings.menu.option === 'vehicle'" />
                <ViewIcons v-else-if="settings.menu.option === 'icons'" />
                <div v-else class="grid h-full min-h-0 grid-cols-2 grid-rows-2 gap-3">
                  <CardStatus />
                  <CardInfo />
                  <CardVehicle />
                  <CardIcons />
                </div>
              </template>
              <Customization v-else :key="section" :section="section" />
            </Transition>
          </div>
        </div>
        <p v-if="custom.storageError" role="alert" class="text-sm text-red-300">{{ custom.storageError }}</p>
      </section>
    </Transition>
  </div>
</template>
