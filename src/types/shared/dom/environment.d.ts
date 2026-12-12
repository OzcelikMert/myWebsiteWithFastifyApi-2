declare global {
  namespace NodeJS {
    interface ProcessEnv {
      API_PROTOCOL: 'http' | 'https';
      API_WEBSOCKET_PROTOCOL: 'ws' | 'wss';
      API_HOST: string;
      API_PORT: string;
      PANEL_PROTOCOL: 'http' | 'https';
      PANEL_HOST: string;
      PANEL_PORT: string;
      RUN_TYPE: 'dev' | 'production';
    }
  }
}

export {};
