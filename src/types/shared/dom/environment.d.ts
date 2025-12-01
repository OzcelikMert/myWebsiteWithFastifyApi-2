declare global {
  namespace NodeJS {
    interface ProcessEnv {
      API_PROTOCOL: 'http' | 'https';
      API_WEBSOCKET_PROTOCOL: 'ws' | 'wss';
      API_HOST: string;
      API_PORT: string;
      RUN_TYPE: 'dev' | 'production';
    }
  }
}

export {};
