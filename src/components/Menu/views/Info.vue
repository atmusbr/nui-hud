<script setup>
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";
import InfoMode1 from "@components/Info/Mode1.vue";
import InfoMode2 from "@components/Info/Mode2.vue";
import InfoMode3 from "@components/Info/Mode3.vue";
import InfoMode4 from "@components/Info/Mode4.vue";
import InfoMode5 from "@components/Info/Mode5.vue";
import InfoMode6 from "@components/Info/Mode6.vue";
import ChevronLeft from "@icons/ChevronLeft.vue";
import GemstoneFill from "@icons/GemstoneFill.vue";
import GemstoneLine from "@icons/GemstoneLine.vue";
import PlayersFill from "@icons/PlayersFill.vue";
import PlayersLine from "@icons/PlayersLine.vue";
import UserFill from "@icons/UserFill.vue";
import UserLine from "@icons/UserLine.vue";
import MicrophoneFill from "@icons/MicrophoneFill.vue";
import MicrophoneLine from "@icons/MicrophoneLine.vue";
import RadioFill from "@icons/RadioFill.vue";
import RadioLine from "@icons/RadioLine.vue";

const settings = useSettingsStore();

const modeComponents = [
  { style: 1, component: InfoMode1 },
  { style: 2, component: InfoMode2 },
  { style: 3, component: InfoMode3 },
  { style: 4, component: InfoMode4 },
  { style: 5, component: InfoMode5 },
  { style: 6, component: InfoMode6 },
];

const iconMap = {
  Gemstone: { fill: GemstoneFill, line: GemstoneLine },
  Players: { fill: PlayersFill, line: PlayersLine },
  User: { fill: UserFill, line: UserLine },
  Microphone: { fill: MicrophoneFill, line: MicrophoneLine },
  Radio: { fill: RadioFill, line: RadioLine },
};

const icon = (name) =>
  iconMap[name][
    ["fill", "line"].includes(settings.modes.icon)
      ? settings.modes.icon
      : "fill"
  ];

const select = (style) => {
  if (settings.modes.info !== style) {
    localStorage.setItem("hud-info-mode", style.toString());
    settings.modes.info = style;
  }
};
</script>

<template>
  <div
    :class="[
      'size-full overflow-hidden overflow-y-auto space-y-4',
      theme.grayscale ? 'scrollbar-custom-grayscale' : 'scrollbar-custom',
    ]"
  >
    <div class="flex items-center gap-4">
      <button
        class="size-8 text-white/50 hover:text-white transition-colors"
        @click="settings.menu.option = ''"
      >
        <ChevronLeft class="size-7" />
      </button>
      <div>
        <h2 class="text-2xl font-bold">Informações</h2>
        <p class="text-white/50">Selecione o estilo das informações</p>
      </div>
    </div>
    <div
      v-for="mode in modeComponents"
      :key="mode.style"
      :class="[
        'mt-2 rounded-md py-4 px-8 border transition-colors flex items-center justify-between gap-4',
        settings.modes.info == mode.style
          ? 'border-main bg-main/10'
          : 'border-white/15 hover:bg-white/5 hover:border-white/30 cursor-pointer',
      ]"
      @click="select(mode.style)"
    >
      <div>
        <h3 class="text-xl font-bold">Estilo {{ mode.style }}</h3>
        <p class="text-white/50">Clique para selecionar esse estilo</p>
      </div>
      <div class="flex items-center gap-4">
        <component :is="mode.component" :icon="icon('Gemstone')" text="123.456" />
        <component :is="mode.component" :icon="icon('Players')" text="123" />
        <component :is="mode.component" :icon="icon('User')" text="1234" />
        <component
          :is="mode.component"
          :icon="icon('Microphone')"
          icon-lg
          title="Microfone"
          text="Normal"
        />
        <component
          :is="mode.component"
          :icon="icon('Radio')"
          icon-lg
          title="Rádio"
          text="123 Mhz"
        />
      </div>
    </div>
  </div>
</template>
