import { mysqlTable, int, varchar, text, timestamp } from 'drizzle-orm/mysql-core';

// Users table (for authorized administrators accessing the dashboard)
export const users = mysqlTable('users', {
  id: int('id').autoincrement().primaryKey(),
  uid: varchar('uid', { length: 191 }).notNull().unique(),
  email: varchar('email', { length: 255 }).notNull(),
  name: varchar('name', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow(),
});

// Leads table to store customer HVAC inquiries
export const leads = mysqlTable('leads', {
  id: int('id').autoincrement().primaryKey(),
  fullName: varchar('full_name', { length: 120 }).notNull(),
  mobileNumber: varchar('mobile_number', { length: 20 }).notNull(),
  email: varchar('email', { length: 160 }),
  companyName: varchar('company_name', { length: 160 }),
  projectType: varchar('project_type', { length: 100 }).notNull(),
  requirementType: varchar('requirement_type', { length: 100 }).notNull(),
  cityLocation: varchar('city_location', { length: 100 }).notNull(),
  approximateArea: varchar('approximate_area', { length: 100 }),
  briefRequirement: text('brief_requirement'),
  preferredContactMethod: varchar('preferred_contact_method', { length: 50 }),
  ctaUsed: varchar('cta_used', { length: 100 }),
  status: varchar('status', { length: 32 }).default('Pending').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
