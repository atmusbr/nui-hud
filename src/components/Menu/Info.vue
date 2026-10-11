<script setup>
import { useSettingsStore } from "@stores/settings";
import InfoMode1 from "@components/Info/Mode1.vue";
import InfoMode2 from "@components/Info/Mode2.vue";
import InfoMode3 from "@components/Info/Mode3.vue";
import InfoMode4 from "@components/Info/Mode4.vue";
import InfoMode5 from "@components/Info/Mode5.vue";
import InfoMode6 from "@components/Info/Mode6.vue";
import GemstoneFill from "@icons/GemstoneFill.vue";
import PlayersFill from "@icons/PlayersFill.vue";
import UserFill from "@icons/UserFill.vue";
import MicrophoneFill from "@icons/MicrophoneFill.vue";
import RadioFill from "@icons/RadioFill.vue";

const settings = useSettingsStore();

const base = [
  { icon: GemstoneFill, text: "123.456" },
  { icon: PlayersFill, text: "123" },
  { icon: UserFill, text: "1234" },
  { icon: MicrophoneFill, text: "Normal", title: "Microfone" },
  { icon: RadioFill, text: "123 Mhz", title: "Rádio" },
];
const row = [...base, ...base];
</script>

<template>
  <div
    class="border border-white/15 rounded-lg p-6 flex flex-col items-stretch hover:bg-white/5 transition-colors cursor-pointer"
    @click="settings.menu.option = 'info'"
  >
    <h2 class="text-2xl font-bold">Informações</h2>
    <p class="text-white/50">Selecione o estilo das informações</p>
    <div class="mt-4 flex-1 overflow-hidden effect-at-middle relative">
      <div
        class="-rotate-3 h-full flex flex-col items-center justify-center gap-8"
      >
        <div
          class="relative w-full flex items-center gap-[1.45rem] animate-infobar1"
        >
          <InfoMode1
            v-for="(item, i) in row"
            :key="i"
            :icon="item.icon"
            :text="item.text"
            :title="item.title"
          />
        </div>
        <div
          class="relative w-full flex items-center gap-[1.45rem] animate-infobar2"
        >
          <InfoMode2
            v-for="(item, i) in row"
            :key="i"
            :icon="item.icon"
            :text="item.text"
            :title="item.title"
          />
        </div>
        <div
          class="relative w-full flex items-center gap-[1.45rem] animate-infobar3"
        >
          <InfoMode3
            v-for="(item, i) in row"
            :key="i"
            :icon="item.icon"
            :text="item.text"
            :title="item.title"
          />
        </div>
        <div
          class="relative w-full flex items-center gap-[1.45rem] animate-infobar1"
        >
          <InfoMode4
            v-for="(item, i) in row"
            :key="i"
            :icon="item.icon"
            :text="item.text"
            :title="item.title"
          />
        </div>
        <div
          class="relative w-full flex items-center gap-[1.45rem] animate-infobar2"
        >
          <InfoMode5
            v-for="(item, i) in row"
            :key="i"
            :icon="item.icon"
            :text="item.text"
            :title="item.title"
          />
        </div>
        <div
          class="relative w-full flex items-center gap-[1.45rem] animate-infobar3"
        >
          <InfoMode6
            v-for="(item, i) in row"
            :key="i"
            :icon="item.icon"
            :text="item.text"
            :title="item.title"
          />
        </div>
      </div>
    </div>
  </div>
</template>
