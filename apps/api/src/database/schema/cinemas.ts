import * as t from 'drizzle-orm/pg-core';
import { timestamps } from './_columns.js';

export const cinemas = t.pgTable('cinemas', {
  id: t.uuid().primaryKey().defaultRandom(),
  name: t.varchar({ length: 255 }).notNull(),
  location: t.text().notNull(),
  ...timestamps,
});
