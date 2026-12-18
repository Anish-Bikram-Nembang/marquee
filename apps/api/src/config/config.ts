import 'dotenv/config';
import * as z from 'zod';

const configSchema = z.object({
  DATABASE_URL: z.string(),
});

export const config = configSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
});

export type Config = z.infer<typeof configSchema>;
