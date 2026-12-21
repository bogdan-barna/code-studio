/* DreamJobs login + register prototypes, built with Vue 3 (no build step: native ES modules + the
   in-browser template compiler, so the pages are served exactly as they sit in the repo).
   The page sets window.AUTH_PAGE ('login' | 'register') before loading this file. */
import { createApp } from 'vue';
import App from './App.js';
import { bindDocument } from './state.js';
import { startShowcase } from './showcase.js';

bindDocument();
startShowcase();
createApp(App).mount('#app');
