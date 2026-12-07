interface ImportMetaEnv {
  /** Overrides LEAD_ENDPOINT in src/data/site.ts (e.g. a test endpoint). */
  readonly PUBLIC_LEAD_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  dataLayer: Record<string, unknown>[];
}
