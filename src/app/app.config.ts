import { ApplicationConfig, provideBrowserGlobalErrorListeners, importProvidersFrom } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { 
  LucideAngularModule, 
  LayoutDashboard, 
  FileText, 
  DraftingCompass, 
  ClipboardCheck, 
  ShieldAlert, 
  Network, 
  MessageSquareCode, 
  Wrench, 
  TestTube, 
  CloudDownload, 
  Rocket, 
  Activity,
  Menu,
  Search,
  Bell,
  Settings,
  HelpCircle,
  ArrowRight,
  User
} from 'lucide-angular';

import { routes } from './app.routes';
import { AUTH_SERVICE } from './core/auth/auth.service';
import { MockAuthService } from './core/auth/mock-auth.service';

import { provideMarkdown } from 'ngx-markdown';
import { provideHighlightOptions } from 'ngx-highlightjs';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(), 
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(),
    { provide: AUTH_SERVICE, useClass: MockAuthService },
    provideMarkdown(),
    provideHighlightOptions({
      fullLibraryLoader: () => import('highlight.js'),
    }),
    importProvidersFrom(LucideAngularModule.pick({ 
      LayoutDashboard, 
      FileText, 
      DraftingCompass, 
      ClipboardCheck, 
      ShieldAlert, 
      Network, 
      MessageSquareCode, 
      Wrench, 
      TestTube, 
      CloudDownload, 
      Rocket, 
      Activity,
      Menu,
      Search,
      Bell,
      Settings,
      HelpCircle,
      ArrowRight,
      User
    }))
  ],
};
