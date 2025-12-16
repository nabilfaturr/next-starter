import { config } from "dotenv";
import { drizzle } from "drizzle-orm/libsql";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

config({ path: resolve(__dirname, "../../.env.local") });
config({ path: resolve(__dirname, "../.env.local") }); // packages .env.local
config({ path: resolve(__dirname, ".env.local") }); // db .env.local

export const db = drizzle({
  connection: {
    url: process.env.TURSO_CONNECTION_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN!,
  },
});
