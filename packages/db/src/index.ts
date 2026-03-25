import { env } from "@my-t-app/env/server";
import { drizzle } from "drizzle-orm/mysql2";

import * as schema from "./schema";

export const db = drizzle(env.DATABASE_URL, {
  schema,
  mode: 'default',
});
