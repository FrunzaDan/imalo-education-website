import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

// Google Analytics is started by ConsentService, and only once the visitor agrees.
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
