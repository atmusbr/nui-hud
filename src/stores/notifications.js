import { reactive } from "vue";

/**
 * Estado das toasts do killfeed (não é uma store pinia; é um estado reativo
 * de módulo). `id` é um contador incremental para as chaves.
 */
export const notifications = reactive({ id: 0, toasts: [] });

export const toasts = notifications.toasts;
