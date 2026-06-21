import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import "./style.css";
import { isEnvBrowser } from "@utils/misc";

async function bootstrap() {
  if (import.meta.env.DEV && isEnvBrowser()) {
    await import("./mock/browser");
  }
  createApp(App).use(createPinia()).mount("#app");
}

bootstrap();
