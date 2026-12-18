import * as t from 'drizzle-orm/pg-core';
import { timestamps } from './_columns.js';

export const films = t.pgTable('films', {
  id: t.uuid().primaryKey().defaultRandom(),
  title: t.varchar({ length: 255 }).notNull(),
  synopsis: t.text().notNull(),
  posterUrl: t.text('poster_url'),
  director: t.varchar({ length: 255 }).notNull(),
  runtimeInMinutes: t.integer('runtime_in_minutes').notNull(),
  ...timestamps,
});
