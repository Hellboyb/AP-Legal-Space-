import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.aplegalspace.app',
  appName: 'AP Legal Space',
  webDir: 'public',
  server: {
    androidScheme: 'https'
  }
};

export default config;
