/// <reference types="vite/client" />

import type { AxiosInstance } from 'axios';
import type { DefineComponent } from 'vue';

declare module '*.vue' {
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

declare global {
  interface ImportMetaEnv {
    readonly VITE_APP_NAME?: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }

  interface Window {
    axios: AxiosInstance;
    TaskflowCurrentUserId?: number | null;
  }

  interface ZiggyRouter {
    current: (name: string) => boolean;
  }

  interface ZiggyRouteFunction {
    (name: string, params?: Record<string, unknown>, absolute?: boolean): string;
    (): ZiggyRouter;
  }

  const route: ZiggyRouteFunction;
}

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    route: ZiggyRouteFunction;
  }
}

