import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import {
  db,
  ensureTablesExist,
  getBootstrapStatus,
  getDatabaseConfigError,
  getDatabaseProviderLabel,
} from './db/index.ts';
import { leads } from './db/schema.ts';
import { desc, eq, sql } from 'drizzle-orm';
import { requireAuth } from './middleware/auth.ts';
import type { AuthRequest } from './middleware/auth.ts';

const app = express();
app.use(express.json());

// Shared lead status enum
export const ALLOWED_LEAD_STATUSES = ['Pending', 'Contacted', 'In Progress', 'Closed'] as const;
export type LeadStatus = (typeof ALLOWED_LEAD_STATUSES)[number];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function normalizePhone(value: unknown): string | null {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const digits = String(value).replace(/\D/g, '');
  let normalized = digits;
  if (digits.length === 12 && digits.startsWith('91')) {
    normalized = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    normalized = digits.slice(1);
  }
  return INDIAN_MOBILE_REGEX.test(normalized) ? normalized : null;
}

function normalizeSurveyDate(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!DATE_REGEX.test(trimmed)) return null;
  const parsed = new Date(`${trimmed}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString().slice(0, 10) === trimmed ? trimmed : null;
}

interface LeadEntity {
  id: number;
  contactName: string;
  emailId: string;
  mobileNumber: string;
  buildingIndustryType: string;
  surveyDate: string;
  leadFor: string;
  status: string;
  createdAt: Date | string;
}

// In-memory fallback leads list when DB is unreachable or unconfigured
const memoryLeads: LeadEntity[] = [];
let nextMemoryId = 1;

// 1. Health check
app.get('/api/health', async (_req, res) => {
  let activeConnection = false;
  const provider = getDatabaseProviderLabel();
  let errorMessage = null;

  try {
    const configError = getDatabaseConfigError();
    if (configError || !db) {
      errorMessage = configError || 'MySQL pool is not initialized.';
    } else {
      await ensureTablesExist();
      await db.execute(sql`SELECT 1`);
      activeConnection = true;
    }
  } catch (error: any) {
    console.warn('API Health check database notice (non-fatal):', error?.message || error);
    errorMessage = error?.message || 'Database connection error';
  }

  const { tablesReady, bootstrapError } = getBootstrapStatus();

  res.json({
    status: 'ok',
    time: new Date().toISOString(),
    databaseConnected: activeConnection,
    tablesReady,
    provider,
    error: errorMessage || bootstrapError,
  });
});

// 2. Public endpoint to submit standardized 5-field lead
app.post('/api/leads', async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({
        error: 'Invalid request payload.',
        details: 'Request body must be a JSON object.',
      });
    }

    const rawContactName = req.body.contactName ?? req.body.fullName ?? req.body.name;
    const rawEmailId = req.body.emailId ?? req.body.email;
    const rawMobile = req.body.mobileNumber ?? req.body.phone ?? req.body.mobile;
    const rawBuildingType =
      req.body.buildingIndustryType ?? req.body.buildingType ?? req.body.projectType;
    const rawSurveyDate = req.body.surveyDate ?? req.body.preferredDate;
    const rawLeadFor = req.body.leadFor ?? req.body.leadSource ?? req.body.source;

    const cleanContactName = sanitizeText(rawContactName, 120);
    if (cleanContactName.length < 2) {
      return res.status(400).json({
        error: 'Invalid Contact Name.',
        details: 'Contact Name is required and must be at least 2 characters (max 120).',
      });
    }

    const cleanEmailId = sanitizeText(rawEmailId, 160).toLowerCase();
    if (!cleanEmailId || !EMAIL_REGEX.test(cleanEmailId)) {
      return res.status(400).json({
        error: 'Invalid Email Id.',
        details: 'Please provide a valid Email Id (e.g. name@domain.com).',
      });
    }

    const cleanMobileNumber = normalizePhone(rawMobile);
    if (!cleanMobileNumber) {
      return res.status(400).json({
        error: 'Invalid Mobile Number.',
        details: 'A valid 10-digit Indian mobile number starting with 6-9 is required.',
      });
    }

    const cleanBuildingType = sanitizeText(rawBuildingType, 120);
    if (!cleanBuildingType) {
      return res.status(400).json({
        error: 'Invalid Building/Industry Type.',
        details: 'Building/Industry Type is required (max 120 characters).',
      });
    }

    const cleanSurveyDate = normalizeSurveyDate(rawSurveyDate);
    if (!cleanSurveyDate) {
      return res.status(400).json({
        error: 'Invalid Survey Date.',
        details: 'Survey Date is required in YYYY-MM-DD format.',
      });
    }

    const cleanLeadFor = sanitizeText(rawLeadFor, 160) || 'General Site Survey';

    let createdLead: LeadEntity | null = null;

    // Try MySQL insertion if configured
    const configError = getDatabaseConfigError();
    if (!configError && db) {
      try {
        await ensureTablesExist();
        const [insertResult] = await db.insert(leads).values({
          contactName: cleanContactName,
          emailId: cleanEmailId,
          mobileNumber: cleanMobileNumber,
          buildingIndustryType: cleanBuildingType,
          surveyDate: cleanSurveyDate,
          leadFor: cleanLeadFor,
          status: 'Pending',
        });
        const insertedId = Number(insertResult?.insertId);
        if (Number.isInteger(insertedId) && insertedId > 0) {
          const rows = await db
            .select()
            .from(leads)
            .where(eq(leads.id, insertedId))
            .limit(1);
          createdLead = rows[0] || {
            id: insertedId,
            contactName: cleanContactName,
            emailId: cleanEmailId,
            mobileNumber: cleanMobileNumber,
            buildingIndustryType: cleanBuildingType,
            surveyDate: cleanSurveyDate,
            leadFor: cleanLeadFor,
            status: 'Pending',
            createdAt: new Date().toISOString(),
          };
        }
      } catch (dbErr: any) {
        console.warn('MySQL lead insert skipped due to connection notice:', dbErr?.message || dbErr);
      }
    }

    // Fallback to in-memory store if DB wasn't available or insert failed
    if (!createdLead) {
      createdLead = {
        id: nextMemoryId++,
        contactName: cleanContactName,
        emailId: cleanEmailId,
        mobileNumber: cleanMobileNumber,
        buildingIndustryType: cleanBuildingType,
        surveyDate: cleanSurveyDate,
        leadFor: cleanLeadFor,
        status: 'Pending',
        createdAt: new Date().toISOString(),
      };
      memoryLeads.unshift(createdLead);
    }

    return res.status(201).json({
      success: true,
      message: 'Lead collected successfully!',
      lead: createdLead,
    });
  } catch (error: any) {
    console.warn('Failed to process lead:', error?.message || error);
    return res.status(500).json({
      error: 'Unable to process lead at this time.',
      details: error?.message,
    });
  }
});

// 3. SECURED: Get all leads for admin dashboard view
app.get('/api/leads', requireAuth, async (_req: AuthRequest, res) => {
  try {
    let dbRecords: LeadEntity[] = [];
    const configError = getDatabaseConfigError();
    if (!configError && db) {
      try {
        await ensureTablesExist();
        dbRecords = await db
          .select()
          .from(leads)
          .orderBy(desc(leads.createdAt));
      } catch (dbErr: any) {
        console.warn('Retrieving MySQL leads skipped:', dbErr?.message || dbErr);
      }
    }
    const combined = [...dbRecords, ...memoryLeads];
    return res.json(combined);
  } catch (error: any) {
    console.warn('Lead retrieval notice:', error?.message || error);
    return res.json(memoryLeads);
  }
});

// 4. SECURED: Update a lead's status
app.put('/api/leads/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const rawId = String(req.params.id ?? '').trim();
    const numId = Number(rawId);
    if (!/^\d+$/.test(rawId) || !Number.isInteger(numId) || numId <= 0) {
      return res.status(400).json({
        error: 'Invalid lead ID.',
        details: 'Lead ID must be a positive integer.',
      });
    }

    const rawStatus = req.body?.status;
    if (typeof rawStatus !== 'string') {
      return res.status(400).json({
        error: 'Invalid status.',
        details: `Allowed status values: ${ALLOWED_LEAD_STATUSES.join(', ')}.`,
      });
    }

    const cleanStatus = rawStatus.trim();
    if (!(ALLOWED_LEAD_STATUSES as readonly string[]).includes(cleanStatus)) {
      return res.status(400).json({
        error: 'Invalid status value.',
        details: `Status must be one of: ${ALLOWED_LEAD_STATUSES.join(', ')}.`,
      });
    }

    let updatedLead: LeadEntity | null = null;

    const configError = getDatabaseConfigError();
    if (!configError && db) {
      try {
        await ensureTablesExist();
        const [updateResult] = await db
          .update(leads)
          .set({ status: cleanStatus })
          .where(eq(leads.id, numId));
        if (updateResult && updateResult.affectedRows > 0) {
          const rows = await db
            .select()
            .from(leads)
            .where(eq(leads.id, numId))
            .limit(1);
          if (rows.length > 0) {
            updatedLead = rows[0];
          }
        }
      } catch (dbErr: any) {
        console.warn('MySQL lead status update notice:', dbErr?.message || dbErr);
      }
    }

    if (!updatedLead) {
      const found = memoryLeads.find((l) => l.id === numId);
      if (found) {
        found.status = cleanStatus;
        updatedLead = found;
      }
    }

    return res.json({ success: true, lead: updatedLead || { id: numId, status: cleanStatus } });
  } catch (error: any) {
    console.warn('Failed to update lead status:', error?.message || error);
    return res.status(500).json({ error: error?.message || 'Update status failed' });
  }
});

export default app;
