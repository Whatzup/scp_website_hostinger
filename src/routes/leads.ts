import { Router } from 'express';
import { desc, eq } from 'drizzle-orm';
import { db, ensureTablesExist, getDatabaseConfigError } from '../db/index.ts';
import { leads } from '../db/schema.ts';
import { requireAuth } from '../middleware/auth.ts';
import type { AuthRequest } from '../middleware/auth.ts';
import {
  getErrMsg,
  parseLeadInput,
  validateLeadStatusUpdate,
  type LeadEntity,
} from '../utils/serverLeadValidation.ts';

const leadsRouter = Router();

// In-memory fallback leads list when DB is unreachable or unconfigured
const memoryLeads: LeadEntity[] = [];
let nextMemoryId = 1;

// Public endpoint to submit standardized 5-field lead
leadsRouter.post('/api/leads', async (req, res) => {
  try {
    const parsed = parseLeadInput(req.body);
    if ('error' in parsed) {
      return res.status(400).json(parsed.error);
    }

    const input = parsed.data;
    let createdLead: LeadEntity | null = null;

    const configError = getDatabaseConfigError();
    if (!configError && db) {
      try {
        await ensureTablesExist();
        const [insertResult] = await db.insert(leads).values({
          ...input,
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
            ...input,
            status: 'Pending',
            createdAt: new Date().toISOString(),
          };
        }
      } catch (dbErr: unknown) {
        console.warn('MySQL lead insert skipped due to connection notice:', getErrMsg(dbErr));
      }
    }

    if (!createdLead) {
      createdLead = {
        id: nextMemoryId++,
        ...input,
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
  } catch (error: unknown) {
    const msg = getErrMsg(error, 'Unable to process lead at this time.');
    console.warn('Failed to process lead:', msg);
    return res.status(500).json({
      error: 'Unable to process lead at this time.',
      details: msg,
    });
  }
});

// SECURED: Get all leads for admin dashboard view
leadsRouter.get('/api/leads', requireAuth, async (_req: AuthRequest, res) => {
  try {
    let dbRecords: LeadEntity[] = [];
    const configError = getDatabaseConfigError();
    if (!configError && db) {
      try {
        await ensureTablesExist();
        dbRecords = await db.select().from(leads).orderBy(desc(leads.createdAt));
      } catch (dbErr: unknown) {
        console.warn('Retrieving MySQL leads skipped:', getErrMsg(dbErr));
      }
    }
    return res.json([...dbRecords, ...memoryLeads]);
  } catch (error: unknown) {
    console.warn('Lead retrieval notice:', getErrMsg(error));
    return res.json(memoryLeads);
  }
});

// SECURED: Update a lead's status
leadsRouter.put('/api/leads/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const validated = validateLeadStatusUpdate(req.params.id, req.body?.status);
    if ('error' in validated) {
      return res.status(400).json(validated.error);
    }

    const { id: numId, status: cleanStatus } = validated;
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
          const rows = await db.select().from(leads).where(eq(leads.id, numId)).limit(1);
          if (rows.length > 0) {
            updatedLead = rows[0];
          }
        }
      } catch (dbErr: unknown) {
        console.warn('MySQL lead status update notice:', getErrMsg(dbErr));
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
  } catch (error: unknown) {
    const msg = getErrMsg(error, 'Update status failed');
    console.warn('Failed to update lead status:', msg);
    return res.status(500).json({ error: msg });
  }
});

export default leadsRouter;
