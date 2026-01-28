import { drizzle } from "drizzle-orm/libsql";

export const db = drizzle({
  connection: {
    url: process.env.TURSO_CONNECTION_URL ?? "libsql://dummy-url",
    authToken: process.env.TURSO_AUTH_TOKEN ?? "dummy-token",
  },
});
