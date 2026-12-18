import * as t from 'drizzle-orm/pg-core';
import { cinemas } from './cinemas.js';
import { timestamps } from './_columns.js';

export const auditoriums = t.pgTable('auditoriums', {
  id: t.uuid().primaryKey().defaultRandom(),
  name: t.varchar({ length: 255 }).notNull(),
  cinemaId: t
    .uuid('cinema_id')
    .notNull()
    .references(() => cinemas.id, { onDelete: 'cascade' }),
  ...timestamps,
});
