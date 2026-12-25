import { createAuthClient } from "better-auth/react";

// No address needed: /api/auth is forwarded to the Express server (see next.config.ts).
export const authClient = createAuthClient();
