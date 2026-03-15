import { pgTable, uuid, text, varchar, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { roles } from './roles.schema';
import { systemParams } from './systemParams.schema';

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: text('password').notNull(),
  name: varchar('name', { length: 100 }),
  createdAt: timestamp('created_at').defaultNow(),
  roleId: uuid('role_id').references(() => roles.id),
  cityId: uuid('city_id').references(() => systemParams.id),
  countryId: uuid('country_id').references(() => systemParams.id),
});

export const usersRelations = relations(users, ({ one }) => ({
  role: one(roles, {
    fields: [users.roleId],
    references: [roles.id],
  }),
  city: one(systemParams, {
    fields: [users.cityId],
    references: [systemParams.id],
  }),
  country: one(systemParams, {
    fields: [users.countryId],
    references: [systemParams.id],
  }),
}));
