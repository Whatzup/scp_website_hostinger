import { db, ensureTablesExist } from './index.ts';
import { users } from './schema.ts';
import { eq } from 'drizzle-orm';

export async function getOrCreateUser(uid: string, email: string, name?: string | null) {
  if (!db) {
    throw new Error('MySQL database is not configured.');
  }

  try {
    await ensureTablesExist();
    await db
      .insert(users)
      .values({
        uid,
        email,
        name: name || null,
      })
      .onDuplicateKeyUpdate({
        set: {
          email,
          name: name || null,
        },
      });

    const rows = await db
      .select()
      .from(users)
      .where(eq(users.uid, uid))
      .limit(1);

    return rows[0];
  } catch (error) {
    console.error('getOrCreateUser database error:', error);
    throw new Error('Failed to register or retrieve user directory.', { cause: error });
  }
}
