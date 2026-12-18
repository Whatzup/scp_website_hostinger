import { mysqlTable, int, varchar, timestamp } from 'drizzle-orm/mysql-core';

// Leads table storing the standardized 5-field inquiry/survey submissions plus lead context
export const leads = mysqlTable('leads', {
  id: int('id').autoincrement().primaryKey(),
  contactName: varchar('contact_name', { length: 120 }).notNull(),
  emailId: varchar('email_id', { length: 160 }).notNull(),
  mobileNumber: varchar('mobile_number', { length: 20 }).notNull(),
  buildingIndustryType: varchar('building_industry_type', { length: 120 }).notNull(),
  surveyDate: varchar('survey_date', { length: 20 }).notNull(),
  leadFor: varchar('lead_for', { length: 160 }).default('General Site Survey').notNull(),
  status: varchar('status', { length: 32 }).default('Pending').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
