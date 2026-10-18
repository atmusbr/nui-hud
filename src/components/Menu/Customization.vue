<script setup>
import { ref } from "vue";
import { useCustomizationStore, colorFields } from "@stores/customization";
import { useSettingsStore } from "@stores/settings";
import Percentage from "@icons/Percentage.vue";

defineProps({ section: String });
const custom = useCustomizationStore();
const settings = useSettingsStore();
const confirmReset = ref(false);
function reset() {
  if (!confirmReset.value) { confirmReset.value = true; return; }
  custom.reset();
  settings.resetStyles();
  confirmReset.value = false;
}
const colorGroups = [
  { label: "Status", keys: ["health", "armor", "stamina", "hunger", "thirst", "oxygen", "stress", "luck", "dexterity", "repose"] },
  { label: "Veículo", keys: ["fuel", "nitro", "rpm", "engine", "pointer"] },
  { label: "Interface", keys: ["icons", "progress-background", "progress-circle", "progress-letter"] },
];
const colorMap = Object.fromEntries(colorFields);
const fieldsFor = keys => keys.map(key => [key, colorMap[key]]);
</script>
<template>
  <div class="flex h-full flex-col overflow-x-hidden overflow-y-auto pr-2 scrollbar-custom">
    <p v-if="custom.storageError" role="alert" class="mb-4 text-sm text-red-300">{{ custom.storageError }}</p>
    <template v-if="section === 'adjustments'">
      <section class="mb-4 grid grid-cols-2 gap-2.5">
        <div
          class="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[.03] px-3 py-2.5 transition-colors hover:border-white/15 hover:bg-white/[.045]">
          <div class="flex min-w-0 items-center gap-2.5"><span
              class="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-white/85">
              <svg class="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20.4155 3.66085C22.3012 5.52939 19.2842 20.7253 16.1883 20.9931C13.5911 21.2177 12.7819 16.0954 12.2348 14.4719C11.695 12.8696 11.0943 12.2927 9.50513 11.767C5.46811 10.4315 3.4496 9.76374 3.04996 8.70639C1.99171 5.90649 18.0071 1.27438 20.4155 3.66085Z" fill="currentColor" />
              </svg>
            </span>
            <div class="min-w-0">
              <h3 class="text-sm font-semibold">Bússola</h3>
              <p class="truncate text-[11px] text-white/40">Rotação no topo da tela</p>
            </div>
          </div>
          <button type="button" data-tooltip="Alternar bússola" :aria-pressed="custom.compass"
            class="hud-tooltip hud-tooltip-bottom shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold"
            :class="custom.compass ? 'bg-main text-mainText' : 'bg-white/10 text-white/60'"
            @click="custom.toggleCompass()">{{ custom.compass ? 'Ativada' : 'Desativada' }}</button>
        </div>
        <div
          class="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[.03] px-3 py-2.5 transition-colors hover:border-white/15 hover:bg-white/[.045]">
          <div class="flex min-w-0 items-center gap-2.5"><span
              class="percentage-icon flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-white/85">
              <Percentage class="size-5" />
              <svg class="hidden" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M20.8839 3.11612C21.372 3.60427 21.372 4.39573 20.8839 4.88388L4.88388 20.8839C4.39573 21.372 3.60427 21.372 3.11612 20.8839C2.62796 20.3957 2.62796 19.6043 3.11612 19.1161L19.1161 3.11612C19.6041 2.62796 20.3957 2.62796 20.8839 3.11612Z" fill="currentColor" />
                <path d="M4.2019 4.2019C5.47111 2.9327 7.52889 2.9327 8.7981 4.2019C10.0673 5.47111 10.0673 7.52889 8.7981 8.7981C7.52889 10.0673 5.47111 10.0673 4.2019 8.7981C2.9327 7.52889 2.9327 5.47111 4.2019 4.2019Z" fill="currentColor" />
                <path d="M15.2019 15.2019C16.4711 13.9327 18.5289 13.9327 19.7981 15.2019C21.0673 16.4711 21.0673 18.5289 21.0673 19.7981C21.0673 21.0673 18.5289 21.0673 19.7981 19.7981C21.0673 18.5289 21.0673 16.4711 19.7981 15.2019Z" fill="currentColor" />
              </svg>
            </span>
            <div class="min-w-0">
              <h3 class="text-sm font-semibold">Porcentagens</h3>
              <p class="truncate text-[11px] text-white/40">Valores nos indicadores</p>
            </div>
          </div>
          <button type="button" data-tooltip="Mostrar ou ocultar porcentagens" :aria-pressed="custom.showPercentage"
            class="hud-tooltip hud-tooltip-right hud-tooltip-bottom shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold"
            :class="custom.showPercentage ? 'bg-main text-mainText' : 'bg-white/10 text-white/60'"
            @click="custom.togglePercentage()">{{ custom.showPercentage ? 'Ativadas' : 'Desativadas' }}</button>
        </div>
      </section>
      <section
        class="mb-4 flex items-center justify-between gap-4 rounded-xl border border-main/20 bg-main/5 px-3 py-2.5 transition-colors hover:border-main/35 hover:bg-main/10">
        <div class="flex min-w-0 items-center gap-2.5"><span
            class="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-white/85">
            <svg class="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M8.43505 5.50658C8.16255 5.81853 8.19452 6.29233 8.50647 6.56483C8.64875 6.68913 8.82471 6.75008 8.99988 6.75001H10.3999C10.6827 6.75001 10.8241 6.75001 10.912 6.83788C10.9999 6.92575 10.9999 7.06717 10.9999 7.35001V9.00013C10.9999 9.55241 11.4476 10.0001 11.9999 10.0001C12.5522 10.0001 12.9999 9.55241 12.9999 9.00013V7.35001C12.9999 7.06717 12.9999 6.92575 13.0877 6.83788C13.1756 6.75001 13.317 6.75001 13.5999 6.75001H15.0007C15.1756 6.7499 15.3512 6.68895 15.4933 6.56483C15.8053 6.29233 15.8372 5.81853 15.5647 5.50658L13.8296 3.52028C13.5504 3.20068 13.2929 2.90574 13.0541 2.69718C12.7948 2.47076 12.4525 2.25 11.9999 2.25C11.5472 2.25 11.205 2.47076 10.9457 2.69718C10.7069 2.90574 10.4493 3.20068 10.1702 3.52028L8.43505 5.50658Z" fill="currentColor" />
              <path d="M8.43505 18.4934C8.16255 18.1815 8.19452 17.7077 8.50647 17.4352C8.64875 17.3109 8.82471 17.2499 8.99988 17.25H10.3999C10.6827 17.25 10.8241 17.25 10.912 17.1621C10.9999 17.0743 10.9999 16.9328 10.9999 16.65V14.9999C10.9999 14.4476 11.4476 13.9999 11.9999 13.9999C12.5522 13.9999 12.9999 14.4476 12.9999 14.9999V16.65C12.9999 16.9328 12.9999 17.0743 13.0877 17.1621C13.1756 17.25 13.317 17.25 13.5999 17.25H15.0007C15.1756 17.2501 15.3512 17.3111 15.4933 17.4352C15.8053 17.7077 15.8372 18.1815 15.5647 18.4934L13.8296 20.4797C13.5504 20.7993 13.2929 21.0943 13.0541 21.3028C12.7948 21.5292 12.4525 21.75 11.9999 21.75C11.5472 21.75 11.205 21.5292 10.9457 21.3028C10.7069 21.0943 10.4493 20.7993 10.1702 20.4797L8.43505 18.4934Z" fill="currentColor" />
              <path d="M18.4935 8.43518C18.1816 8.16267 17.7078 8.19464 17.4353 8.50659C17.311 8.64888 17.25 8.82483 17.2501 9L17.2501 10.4C17.2501 10.6828 17.2501 10.8243 17.1622 10.9121C17.0744 11 16.933 11 16.6501 11L15 11C14.4477 11 14 11.4477 14 12C14 12.5523 14.4477 13 15 13L16.6501 13C16.933 13 17.0744 13 17.1622 13.0879C17.2501 13.1757 17.2501 13.3172 17.2501 13.6L17.2501 15.0008C17.2502 15.1757 17.3112 15.3514 17.4353 15.4934C17.7078 15.8054 18.1816 15.8374 18.4935 15.5648L20.4798 13.8297C20.7994 13.5506 21.0944 13.293 21.3029 13.0542C21.5294 12.7949 21.7501 12.4527 21.7501 12C21.7501 11.5474 21.5294 11.2051 21.3029 10.9458C21.0944 10.707 20.7994 10.4495 20.4798 10.1703L18.4935 8.43518Z" fill="currentColor" />
              <path d="M5.5067 8.43518C5.81865 8.16267 6.29245 8.19464 6.56496 8.50659C6.68925 8.64888 6.7502 8.82483 6.75013 9L6.75013 10.4C6.75013 10.6828 6.75013 10.8243 6.838 10.9121C6.92587 11 7.06729 11 7.35013 11L9.00025 11C9.55254 11 10.0003 11.4477 10.0003 12C10.0003 12.5523 9.55254 13 9.00025 13L7.35013 13C7.06729 13 6.92587 13 6.838 13.0879C6.75013 13.1757 6.75013 13.3172 6.75013 13.6L6.75013 15.0008C6.75002 15.1757 6.68907 15.3514 6.56496 15.4934C6.29245 15.8054 5.81865 15.8374 5.5067 15.5648L3.52041 13.8297C3.2008 13.5506 2.90586 13.293 2.6973 13.0542C2.47088 12.7949 2.25012 12.4527 2.25012 12C2.25012 11.5474 2.47088 11.2051 2.6973 10.9458C2.90586 10.707 3.2008 10.4495 3.52041 10.1703L5.5067 8.43518Z" fill="currentColor" />
            </svg>
          </span>
          <div class="min-w-0">
            <h3 class="text-sm font-semibold">Posicionar HUD</h3>
            <p class="truncate text-[11px] text-white/45">Arraste os blocos diretamente na tela para ajustar cada
              elemento.</p>
          </div>
        </div>
        <button type="button" data-tooltip="Abrir editor de posições" class="hud-tooltip hud-tooltip-right shrink-0 rounded-md bg-main px-3 py-1.5 text-xs font-semibold text-mainText"
          @click="custom.begin()">Editar posições</button>
      </section>
      <div class="mb-2 flex items-end justify-between">
        <div>
          <h3 class="text-lg font-bold">Paleta da HUD</h3>
          <p class="mt-1 text-xs text-white/50">Escolha uma cor para cada grupo de elementos.</p>
        </div>
      </div>
      <div class="grid gap-3 lg:grid-cols-[1.5fr_1fr_1fr]">
        <section v-for="group in colorGroups" :key="group.label"
          class="rounded-xl border border-white/10 bg-white/[.02] p-2.5 shadow-sm">
          <h4 class="mb-2 px-1 text-[10px] font-bold uppercase tracking-[.18em] text-white/45">{{ group.label }}</h4>
          <div class="grid gap-1.5" :class="group.label === 'Status' ? 'grid-cols-2' : 'grid-cols-1'">
            <div v-for="[key, label] in fieldsFor(group.keys)" :key="key"
              class="group flex min-w-0 items-center gap-2.5 rounded-lg border border-white/10 bg-white/[.035] px-2.5 py-2 transition-colors hover:border-white/15 hover:bg-white/[.06]">
              <label :aria-label="label"
                class="relative size-7 shrink-0 cursor-pointer overflow-hidden rounded-md border border-white/20 shadow-sm transition-transform hover:scale-105">
                <span class="absolute inset-0" :style="{ backgroundColor: custom.colorHex(key) }"></span>
                <input type="color" :value="custom.colorHex(key)"
                  class="absolute inset-0 size-full cursor-pointer opacity-0"
                  @input="custom.setColor(key, $event.target.value)" />
              </label>
              <div class="min-w-0 flex-1">
                <p class="truncate text-xs font-semibold leading-tight text-white/85">{{ label }}</p>
                <p class="mt-0.5 text-[9px] uppercase tracking-wider text-white/40">{{ custom.colorHex(key) }}</p>
              </div>
              <button type="button" data-tooltip="Restaurar cor" :aria-label="`Restaurar ${label}`" :disabled="!custom.colors[key]"
                class="hud-tooltip flex size-6 shrink-0 items-center justify-center rounded-md text-xs text-white/30 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-25"
                @click="custom.resetColor(key)">↺</button>
            </div>
          </div>
        </section>
      </div>
      <section
        class="mt-auto flex items-center justify-between gap-4 rounded-xl border border-reject-background/30 bg-reject-background/5 px-3 py-2.5">
        <div class="flex min-w-0 items-center gap-2.5">
          <span class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-reject-background/15 text-reject-background">
            <svg class="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M19.5191 11.3022C20.1729 10.6347 20.7158 10.0805 21.0883 9.58228C21.481 9.05707 21.7512 8.50925 21.7514 7.85029C21.7516 7.19134 21.4817 6.64337 21.0893 6.11793C20.717 5.61945 20.1745 5.06493 19.5211 4.3971L18.7048 3.56266C18.0434 2.88659 17.4942 2.32524 16.9999 1.93986C16.4795 1.53425 15.9303 1.2502 15.2643 1.25C14.5982 1.2498 14.0488 1.53353 13.5283 1.93884C13.0337 2.32392 12.4842 2.88493 11.8224 3.56061L9.32614 6.11077C9.13216 6.30894 9.03517 6.40802 9.03516 6.53038C9.03514 6.65275 9.1321 6.75186 9.32602 6.95008L16.1211 13.8957C16.3228 14.1018 16.4236 14.2049 16.5498 14.2049C16.6759 14.205 16.7768 14.102 16.9786 13.8959L19.5191 11.3022Z" fill="currentColor" />
              <path d="M14.7385 15.3448C14.9324 15.5429 15.0293 15.642 15.0293 15.7643C15.0293 15.8867 14.9324 15.9858 14.7385 16.1839L12.9447 18.0174C12.3891 18.5858 12.008 18.9756 11.5428 19.2425C11.273 19.3974 10.9856 19.5188 10.6867 19.6042C10.171 19.7514 9.52646 19.7512 8.73792 19.751C7.94939 19.7512 7.3049 19.7514 6.78912 19.6042C6.49029 19.5188 6.20288 19.3974 5.93307 19.2425C5.46788 18.9756 5.08681 18.5858 4.53111 18.0174C3.97251 17.4465 3.25734 16.7155 2.92829 16.291C2.58308 15.8457 2.32802 15.384 2.26707 14.8264C2.24431 14.6182 2.24431 14.408 2.26707 14.1997C2.32802 13.6421 2.58308 13.1804 2.92829 12.7351C3.25733 12.3107 3.72134 11.8364 4.27991 11.2655L7.08579 8.39906C7.28759 8.1929 7.38849 8.08983 7.51466 8.08984C7.64083 8.08986 7.7417 8.19297 7.94344 8.39918L14.7385 15.3448Z" fill="currentColor" />
              <path fill-rule="evenodd" clip-rule="evenodd" d="M8.75 21.75C8.75 21.1977 9.19772 20.75 9.75 20.75L20.75 20.75C21.3023 20.75 21.75 21.1977 21.75 21.75C21.75 22.3023 21.3023 22.75 20.75 22.75L9.75 22.75C9.19772 22.75 8.75 22.3023 8.75 21.75Z" fill="currentColor" />
            </svg>
          </span>
          <div class="min-w-0">
            <h3 class="text-sm font-semibold">Restaurar HUD</h3>
            <p class="mt-1 truncate text-[11px] text-white/45">Voltar aos padrões de estilos, cores e posições.</p>
          </div>
        </div>
        <button type="button" data-tooltip="Restaurar estilos, cores e posições" class="hud-tooltip hud-tooltip-right shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold"
          :class="confirmReset ? 'bg-reject-background text-reject-letter' : 'bg-white/10 text-white/70 hover:bg-white/15 hover:text-white'"
          @click="reset">{{ confirmReset ? 'Confirmar' : 'Restaurar' }}</button>
      </section>
    </template>
  </div>
</template>
