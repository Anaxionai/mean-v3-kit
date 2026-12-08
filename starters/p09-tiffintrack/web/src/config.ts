import { environment } from './environments/environment';

// The one place the web app keeps a server address (task 18). The app talks only to the
// WebSocket server, never to the API. ng serve reads wsUrl from
// environments/environment.development.ts; ng build reads environments/environment.ts, where
// wsUrl is empty, so the fallback after || is used.
export const WS_URL = environment.wsUrl || 'ws://localhost:3001';
