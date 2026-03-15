import { pgTable, uuid, text, boolean, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { users } from './users.schema';

// System Parameters Table
export const systemParams = pgTable('system_params', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  type: text('type').notNull(), // e.g., "CITY_TYPE", "TEMPLATE_TYPE" etc.
  isParent: boolean('is_parent').notNull(), // "true" or "false"
  parentId: uuid('parent_id').references(() => systemParams.id, {
    onDelete: 'cascade',
  }),
  code: text('code'), // e.g., "KHO", "01" et .
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at')
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const systemParamsRelations = relations(systemParams, ({ one, many }) => ({

  parent: one(systemParams, {
    fields: [systemParams.parentId],
    references: [systemParams.id],
  }),

  children: many(systemParams),

  usersCity: many(users),

  usersCountry: many(users),

}));
