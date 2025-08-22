import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import { StatusBar, Style } from '@capacitor/status-bar';

const initializeStatusBar = async () => {
  try {
    await StatusBar.setStyle({ style: Style.Dark });
    await StatusBar.setBackgroundColor({ color: '#1a1a1a' });
    
    await StatusBar.setOverlaysWebView({ overlay: false });
    
    await StatusBar.show();
    
  } catch (error) {
    console.log('Status bar ayarlanamadı (web platformunda)', error);
  }
};

initializeStatusBar().then(() => {
  bootstrapApplication(AppComponent, appConfig)
    .catch(err => console.error(err));
});
