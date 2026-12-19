import type { CapacitorConfig } from '@capacitor/cli';

// Turns the built Angular app into an Android app (APK). The app files are packed
// inside the APK, so it works offline and needs no hosting.
const config: CapacitorConfig = {
  appId: 'com.learningnotes.app',
  appName: 'Learning Notes',
  webDir: 'dist/angulartutorial/browser',
};

export default config;
