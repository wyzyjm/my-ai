/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BASE_API: string;
  // 在这里定义你所有以 VITE_ 开头的环境变量
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
