import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import type { Usuarios } from '@/app/lib/definitions';
import bcrypt from 'bcrypt';
import { pool } from '@/app/config/mysql';
import { RowDataPacket } from 'mysql2';
 
async function getUserByEmail(email: string): Promise<Usuarios | undefined> {
  try {
     const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT 
       BIN_TO_UUID(usuario_id) AS usuario_id,
       usuario_email,
       usuario_clave,
       usuario_nombre,
       usuario_apellido,
       status_valor
     FROM usuarios
     WHERE usuario_email = ?`, [email]);
     return(rows as Usuarios[])[0];
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw new Error('Failed to fetch user.');
  }
}

export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(rawCreds) {
        const parsed = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(rawCreds);
 
          if (parsed.success) {
            const { email, password } = parsed.data;
            const user = await getUserByEmail(email);
          if (!user) return null;

          const passwordsMatch = await bcrypt.compare(password, user.usuario_clave);
 
          if (passwordsMatch && user.status_valor === 1) return {
            id: user.usuario_id,
            email: user.usuario_email,
            name: `${user.usuario_nombre} ${user.usuario_apellido}`,
            status_valor: user.status_valor as any, // to include in JWT
          }
        }
 
        console.log('Invalid credentials');
        return null;
      },
    }),
  ],
});