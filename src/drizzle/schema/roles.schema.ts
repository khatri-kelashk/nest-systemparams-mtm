import { pgTable, uuid, varchar, jsonb } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { users } from './users.schema';

export const roles = pgTable('roles', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull().unique(),
  permissions: jsonb('permissions').$type<Record<string, any>>().default({})
});

export const rolesRelations = relations(roles, ({ many }) => ({
  users: many(users),
}));
