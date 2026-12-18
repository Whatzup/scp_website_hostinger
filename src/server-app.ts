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
import { getOrCreateUser } from './db/users.ts';

const app = express();
app.use(express.json());

// Shared lead status enum
export const ALLOWED_LEAD_STATUSES = ['Pending', 'Contacted', 'In Progress', 'Closed'] as const;
export type LeadStatus = (typeof ALLOWED_LEAD_STATUSES)[number];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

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

interface LeadEntity {
  id: number;
  fullName: string;
  mobileNumber: string;
  email: string | null;
  companyName: string | null;
  projectType: string;
  requirementType: string;
  cityLocation: string;
  approximateArea: string | null;
  briefRequirement: string | null;
  preferredContactMethod: string | null;
  ctaUsed: string | null;
  status: string;
  createdAt: Date | string;
}

// In-memory fallback leads list when DB is unreachable or unconfigured
const memoryLeads: LeadEntity[] = [];
let nextMemoryId = 1;

// 1. Health check
app.get('/api/health', async (req, res) => {
  let activeConnection = false;
  const provider = getDatabaseProviderLabel();
  let errorMessage = null;

  try {
    const configError = getDatabaseConfigError();
    if (configError || !db) {
      errorMessage = configError || 'MySQL pool is not initialized.';
    } else {
      await ensureTablesExist();

      // Execute a quick validation query against Hostinger MySQL.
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

// 2. Public endpoint to submit lead
app.post('/api/leads', async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({
        error: 'Invalid request payload.',
        details: 'Request body must be a JSON object.',
      });
    }

    const rawFullName = req.body.fullName ?? req.body.name;
    const rawMobile = req.body.mobileNumber ?? req.body.phone ?? req.body.mobile;
    const rawEmail = req.body.email;
    const rawCompany = req.body.companyName ?? req.body.company;
    const rawProjectType = req.body.projectType;
    const rawRequirementType = req.body.requirementType;
    const rawCity = req.body.cityLocation ?? req.body.city;
    const rawApproximateArea = req.body.approximateArea;
    const rawBrief = req.body.briefRequirement ?? req.body.brief ?? req.body.message;
    const rawPreferredContact = req.body.preferredContactMethod;
    const rawCtaUsed = req.body.ctaUsed;

    const cleanName = sanitizeText(rawFullName, 120);
    if (cleanName.length < 2) {
      return res.status(400).json({
        error: 'Invalid Full Name.',
        details: 'Full Name is required and must be at least 2 characters (max 120).',
      });
    }

    const cleanPhone = normalizePhone(rawMobile);
    if (!cleanPhone) {
      return res.status(400).json({
        error: 'Invalid Mobile Number.',
        details: 'A valid 10-digit Indian mobile number starting with 6-9 is required.',
      });
    }

    let cleanEmail: string | null = null;
    if (rawEmail !== undefined && rawEmail !== null && rawEmail !== '') {
      if (typeof rawEmail !== 'string') {
        return res.status(400).json({
          error: 'Invalid Email Address.',
          details: 'Email must be a valid string.',
        });
      }
      const trimmedEmail = sanitizeText(rawEmail, 160).toLowerCase();
      if (trimmedEmail) {
        if (!EMAIL_REGEX.test(trimmedEmail)) {
          return res.status(400).json({
            error: 'Invalid Email Address.',
            details: 'Please provide a valid email address (e.g. name@domain.com).',
          });
        }
        cleanEmail = trimmedEmail;
      }
    }

    const cleanCompany = sanitizeText(rawCompany, 160) || null;

    const cleanProjectType = sanitizeText(rawProjectType, 100);
    if (!cleanProjectType) {
      return res.status(400).json({
        error: 'Invalid Project Type.',
        details: 'Project Type is required (max 100 characters).',
      });
    }

    const cleanRequirementType = sanitizeText(rawRequirementType, 100);
    if (!cleanRequirementType) {
      return res.status(400).json({
        error: 'Invalid Requirement Type.',
        details: 'Requirement Type is required (max 100 characters).',
      });
    }

    const cleanCity = sanitizeText(rawCity, 100);
    if (!cleanCity) {
      return res.status(400).json({
        error: 'Invalid City / Location.',
        details: 'City / Location is required (max 100 characters).',
      });
    }

    const cleanArea =
      rawApproximateArea !== undefined && rawApproximateArea !== null
        ? sanitizeText(String(rawApproximateArea), 100) || null
        : null;
    const cleanBrief = sanitizeText(rawBrief, 1500) || null;
    const cleanPreferredContact = sanitizeText(rawPreferredContact, 50) || null;
    const cleanCtaUsed = sanitizeText(rawCtaUsed, 100) || 'Default CTA';

    let createdLead: LeadEntity | null = null;

    // Try MySQL insertion if configured
    const configError = getDatabaseConfigError();
    if (!configError && db) {
      try {
        await ensureTablesExist();
        const [insertResult] = await db.insert(leads).values({
          fullName: cleanName,
          mobileNumber: cleanPhone,
          email: cleanEmail,
          companyName: cleanCompany,
          projectType: cleanProjectType,
          requirementType: cleanRequirementType,
          cityLocation: cleanCity,
          approximateArea: cleanArea,
          briefRequirement: cleanBrief,
          preferredContactMethod: cleanPreferredContact,
          ctaUsed: cleanCtaUsed,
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
            fullName: cleanName,
            mobileNumber: cleanPhone,
            email: cleanEmail,
            companyName: cleanCompany,
            projectType: cleanProjectType,
            requirementType: cleanRequirementType,
            cityLocation: cleanCity,
            approximateArea: cleanArea,
            briefRequirement: cleanBrief,
            preferredContactMethod: cleanPreferredContact,
            ctaUsed: cleanCtaUsed,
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
        fullName: cleanName,
        mobileNumber: cleanPhone,
        email: cleanEmail,
        companyName: cleanCompany,
        projectType: cleanProjectType,
        requirementType: cleanRequirementType,
        cityLocation: cleanCity,
        approximateArea: cleanArea,
        briefRequirement: cleanBrief,
        preferredContactMethod: cleanPreferredContact,
        ctaUsed: cleanCtaUsed,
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

// 3. SECURED: Sync current logged-in user with DB
app.post('/api/users/sync', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { uid, email, name } = req.user!;
    try {
      const user = await getOrCreateUser(uid, email || '', name || null);
      return res.json({ success: true, user });
    } catch (dbError: any) {
      console.warn('User sync DB notice:', dbError?.message || dbError);
      return res.json({
        success: true,
        user: { id: 1, uid, email: email || '', name: name || 'Admin User' }
      });
    }
  } catch (error: any) {
    return res.status(500).json({ error: error?.message || 'User sync failed' });
  }
});

// 4. SECURED: Get all leads for admin dashboard view
app.get('/api/leads', requireAuth, async (req: AuthRequest, res) => {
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
    // Return DB records if present, merged with in-memory fallback leads
    const combined = [...dbRecords, ...memoryLeads];
    return res.json(combined);
  } catch (error: any) {
    console.warn('Lead retrieval notice:', error?.message || error);
    return res.json(memoryLeads);
  }
});

// 5. SECURED: Update a lead's status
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
