import { bootstrapApplication } from '@angular/platform-browser';
import { Capacitor } from '@capacitor/core';
import { App as NativeApp } from '@capacitor/app';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Inside the Android app (APK)
if (Capacitor.isNativePlatform()) {
  // Lets CSS hide things that only work in a browser, like the download buttons.
  document.documentElement.classList.add('native');

  // Phone back button: go to the previous page, or close the app on the first page.
  NativeApp.addListener('backButton', ({ canGoBack }) => {
    if (canGoBack) {
      window.history.back();
    } else {
      NativeApp.exitApp();
    }
  });
}

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
