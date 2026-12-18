import * as t from 'drizzle-orm/pg-core';
import { auditoriums } from './auditoriums.js';
import { films } from './films.js';
import { timestamps } from './_columns.js';

export const showtimes = t.pgTable('showtimes', {
  id: t.uuid().primaryKey().defaultRandom(),
  auditoriumId: t
    .uuid('auditorium_id')
    .notNull()
    .references(() => auditoriums.id),
  filmId: t
    .uuid('film_id')
    .notNull()
    .references(() => films.id),
  startsAt: t.timestamp('starts_at', { withTimezone: true }).notNull(),
  ...timestamps,
});
