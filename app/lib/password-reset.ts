// app/lib/password-reset.ts
import crypto from 'crypto';
import { pool } from '@/app/config/mysql';
import { RowDataPacket } from 'mysql2';

export function generateToken(): { token: string; hash: string } {
  const token = crypto.randomBytes(32).toString('hex'); // 64-char hex
  const hash = crypto.createHash('sha256').update(token).digest('hex'); // 64-char hex
  return { token, hash };
}

export async function getUserIdByEmail(email: string): Promise<string | null> {
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT BIN_TO_UUID(usuario_id) AS usuario_id FROM usuarios WHERE usuario_email = ?',
    [email]
  );
  const r = rows[0] as { usuario_id?: string } | undefined;
  return r?.usuario_id ?? null;
}

export async function createPasswordReset(userIdUuid: string, hash: string, ttlMinutes = 30) {
  // expire in N minutes
  const [rows] = await pool.query(
    `INSERT INTO password_resets (user_id, token_hash, expires_at)
     VALUES (UUID_TO_BIN(?), ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL ? MINUTE))`,
    [userIdUuid, hash, ttlMinutes]
  );
  return rows;
}

export async function validateAndConsumeToken(email: string, token: string) {
  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

  // Get user + reset record (join on email for simplicity)
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT
       pr.id,
       BIN_TO_UUID(u.usuario_id) AS usuario_id
     FROM password_resets pr
     JOIN usuarios u ON u.usuario_id = pr.user_id
     WHERE u.usuario_email = ?
       AND pr.token_hash = ?
       AND pr.expires_at > UTC_TIMESTAMP()
     ORDER BY pr.created_at DESC
     LIMIT 1`,
    [email, tokenHash]
  );
  const rec = rows[0] as { id?: Buffer; usuario_id?: string } | undefined;
  if (!rec?.id || !rec?.usuario_id) return null;

  // Consume (delete) the token to make it single-use
  await pool.query('DELETE FROM password_resets WHERE id = ?', [rec.id]);

  return rec.usuario_id; // UUID string
}
