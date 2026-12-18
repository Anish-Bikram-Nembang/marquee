import * as t from 'drizzle-orm/pg-core';
import { auditoriums } from './auditoriums.js';
import { timestamps } from './_columns.js';

export const seatTypeEnum = t.pgEnum('seat_type', ['standard', 'premium']);

export const seats = t.pgTable(
  'seats',
  {
    id: t.uuid().primaryKey().defaultRandom(),
    auditoriumId: t
      .uuid('auditorium_id')
      .notNull()
      .references(() => auditoriums.id, { onDelete: 'cascade' }),
    rowLabel: t.varchar('row_label', { length: 15 }).notNull(),
    seatNumber: t.varchar('seat_number', { length: 15 }).notNull(),
    type: seatTypeEnum().notNull(),
    ...timestamps,
  },
  (table) => [
    t
      .unique('uq_seats_auditorium_id_row_label_seat_number')
      .on(table.auditoriumId, table.rowLabel, table.seatNumber),
  ],
);
