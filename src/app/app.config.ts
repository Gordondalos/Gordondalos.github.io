import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  NavigationError,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withNavigationErrorHandler,
} from '@angular/router';
import { routes } from './app.routes';

// После нового деплоя у ленивых чанков меняются имена файлов. Вкладка, открытая до деплоя,
// не может их загрузить — тогда перезагружаем страницу по целевому адресу.
function reloadOnStaleChunk({ error, url }: NavigationError): void {
  const message = error instanceof Error ? error.message : String(error);
  if (/dynamically imported module|Importing a module script failed|ChunkLoadError/i.test(message)) {
    window.location.assign(url);
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      withNavigationErrorHandler(reloadOnStaleChunk),
    ),
  ],
};
