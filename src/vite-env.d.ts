/// <reference types="vite/client" />

interface ImportMetaEnv {
  // 在这里定义你所有以 VITE_ 开头的环境变量
  readonly VITE_BASE_API: string;
  readonly VITE_API_BASE_INS: string;
  readonly VITE_APP_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
